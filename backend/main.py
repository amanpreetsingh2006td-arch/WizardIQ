"""WizardIQ account API. Run from the repository root."""
import os
from contextlib import asynccontextmanager
from datetime import datetime, timezone, timedelta
from typing import Literal

import jwt
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError
from bson import ObjectId
from dotenv import load_dotenv
from fastapi import Depends, FastAPI, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel, EmailStr, Field, SecretStr
from pymongo import MongoClient, DESCENDING
from pymongo.errors import DuplicateKeyError

load_dotenv()
hasher = PasswordHasher()
bearer = HTTPBearer()
dummy = hasher.hash(os.urandom(32))


class Credentials(BaseModel):
    email: EmailStr
    password: SecretStr = Field(min_length=12, max_length=128)


class Profile(BaseModel):
    name: str = Field(min_length=1, max_length=80, pattern=r'\S')


class Registration(Credentials, Profile):
    pass


class Search(BaseModel):
    town: str = Field(min_length=1, max_length=100, pattern=r'\S')
    budget: int = Field(gt=0, le=999999999)
    idea: str = Field(default='', max_length=160)


class Report(Search):
    summary: str = Field(min_length=1, max_length=2000, pattern=r'\S')


class Feedback(BaseModel):
    town: str = Field(min_length=1, max_length=100, pattern=r'\S')
    business: str = Field(min_length=1, max_length=160, pattern=r'\S')
    experience: Literal['Slow', 'Steady', 'Busy']
    consent: Literal[True]


def public(doc):
    return dict(id=str(doc['_id']), name=doc['name'], email=doc['email'])


def create_app(client=None, secret=None):
    key = secret or os.getenv('JWT_SECRET', '')
    mongo = client if client is not None else MongoClient(
        os.getenv('MONGO_URI', 'mongodb://127.0.0.1:27017'),
        connect=False, serverSelectionTimeoutMS=4000)
    db = mongo[os.getenv('MONGO_DB', 'wizardiq')]

    @asynccontextmanager
    async def lifespan(app):
        if len(key) < 32:
            raise RuntimeError('Set JWT_SECRET in .env using the README instructions.')
        try:
            db.users.create_index('email', unique=True)
            for col in [db.history, db.reports, db.feedback]:
                col.create_index([('owner', 1), ('created', DESCENDING)])
            yield
        finally:
            if client is None:
                mongo.close()

    api = FastAPI(title='WizardIQ • Module 1', version='1.0', lifespan=lifespan)

    def user(auth: HTTPAuthorizationCredentials = Depends(bearer)):
        try:
            payload = jwt.decode(auth.credentials, key, algorithms=['HS256'],
                                 issuer='wizardiq', options={'require':['sub','exp','iat']})
            if ObjectId.is_valid(payload['sub']):
                account = db.users.find_one({'_id': ObjectId(payload['sub'])})
                if account:
                    return account
        except jwt.InvalidTokenError:
            pass
        raise HTTPException(401, 'Invalid or expired access token')

    @api.post('/register', status_code=201)
    def register(data: Registration):
        doc = dict(name=data.name.strip(), email=data.email.lower(),
                   password_hash=hasher.hash(data.password.get_secret_value()))
        try:
            db.users.insert_one(doc)
        except DuplicateKeyError:
            raise HTTPException(409, 'Email already registered')
        return public(doc)

    @api.post('/login')
    def login(data: Credentials):
        doc = db.users.find_one({'email':data.email.lower()})
        try:
            hasher.verify(doc['password_hash'] if doc else dummy, data.password.get_secret_value())
        except VerifyMismatchError:
            raise HTTPException(401, 'Invalid credentials')
        if not doc:
            raise HTTPException(401, 'Invalid credentials')
        now = datetime.now(timezone.utc)
        token = jwt.encode(dict(sub=str(doc['_id']), iss='wizardiq', iat=now,
                                exp=now + timedelta(minutes=30)), key, algorithm='HS256')
        return dict(access_token=token, token_type='bearer')

    @api.get('/me')
    def profile(account=Depends(user)):
        return public(account)

    @api.patch('/me')
    def rename(data: Profile, account=Depends(user)):
        account['name'] = data.name.strip()
        db.users.update_one({'_id':account['_id']}, {'$set':{'name':account['name']}})
        return public(account)

    def save(col, data, account):
        doc = dict(**data.model_dump(), owner=account['_id'], created=datetime.now(timezone.utc))
        return {'id':str(col.insert_one(doc).inserted_id)}

    def recent(col, account):
        return list(col.find({'owner':account['_id']}, {'owner':0,'_id':0})
                    .sort('created', DESCENDING).limit(50))

    @api.post('/history', status_code=201)
    def record_search(data: Search, account=Depends(user)):
        return save(db.history, data, account)

    @api.get('/history')
    def searches(account=Depends(user)):
        return recent(db.history, account)

    @api.post('/reports', status_code=201)
    def record_report(data: Report, account=Depends(user)):
        return save(db.reports, data, account)

    @api.get('/reports')
    def reports(account=Depends(user)):
        return recent(db.reports, account)

    @api.post('/feedback', status_code=201)
    def feedback(data: Feedback, account=Depends(user)):
        return save(db.feedback, data, account)

    return api


app = create_app()
