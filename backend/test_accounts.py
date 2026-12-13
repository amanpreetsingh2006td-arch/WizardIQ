import secrets
import jwt
import mongomock
import pytest
from fastapi.testclient import TestClient
from backend.main import create_app

credentials = dict(email='owner@example.com', password='Example-only-0971')


@pytest.fixture
def api(monkeypatch):
    monkeypatch.setenv('MONGO_DB', 'test_account')
    mock = mongomock.MongoClient()
    key = secrets.token_hex(32)
    with TestClient(create_app(mock, key)) as client:
        yield client, mock.test_account, key


def account(client, email=credentials['email']):
    data = dict(credentials, email=email)
    result = client.post('/register', json=dict(data, name='Owner'))
    assert result.status_code == 201 and 'password_hash' not in result.json()
    token = client.post('/login', json=data).json()['access_token']
    return {'Authorization':'Bearer '+token}


def test_credentials(api):
    c, db, _ = api
    auth = account(c)
    assert db.users.find_one()['password_hash'].startswith('$argon2id$')
    assert c.post('/register', json=dict(credentials,name='A',email='OWNER@example.com')).status_code == 409
    assert c.post('/login', json=dict(credentials,password='Incorrect-password')).status_code == 401
    assert c.patch('/me', headers=auth,json={'name':'Aman'}).status_code == 200
    assert c.get('/me',headers=auth).json()['name']=='Aman'


def test_access(api):
    c, _, key = api
    account(c)
    for path in ['/me','/history','/reports']:
        assert c.get(path).status_code in (401,403)
    expired = jwt.encode(dict(sub='0'*24,exp=1,iat=0,iss='wizardiq'),key,algorithm='HS256')
    for token in ['broken',expired]:
        assert c.get('/me',headers={'Authorization':'Bearer '+token}).status_code==401


@pytest.mark.parametrize('path',['/reports','/history'])
def test_private_records(api,path):
    c,_,_=api
    first=account(c)
    second=account(c,'other@example.com')
    data=dict(town='Udhampur',budget=500000,idea='Tuck shop',summary='Sample')
    assert c.post(path,headers=first,json=data).status_code==201
    assert c.get(path,headers=first).json()[0]['town']=='Udhampur'
    assert c.get(path,headers=second).json()==[]


def test_feedback(api):
    c,db,_=api
    auth=account(c)
    data=dict(town='Udhampur',business='Stationery',experience='Busy',consent=False)
    assert c.post('/feedback',headers=auth,json=data).status_code==422
    assert db.feedback.count_documents({})==0
    data['consent']=True
    assert c.post('/feedback',headers=auth,json=data).status_code==201
