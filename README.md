<p align="center"><img src="docs/wizardiq.png" width="400" alt="WizardIQ"></p>

# WizardIQ

**Which business fits this neighbourhood and my budget?**

WizardIQ is a student project for exploring local business opportunities. An entrepreneur can start with a town, a specific shop location, a business idea or a budget. The goal is to explain each recommendation using local evidence and show what still needs a field visit.

**Current milestone • Module 1** — A local FastAPI account service with MongoDB storage. Try it in Swagger UI. The earlier HTML demo is separate. This repository does not yet generate market recommendations or include the React interface.

[Architecture](#system-architecture) · [Windows setup](#run-on-windows) · [API walkthrough](#try-module-1) · [GitHub guide](docs/GITHUB.md)

## What we are building

| Search area | Business idea | Planned answer |
|---|---|---|
| Whole town | Leave blank | Which business categories and neighbourhoods deserve a closer look? |
| Whole town | Tuck shop | Which localities have potential customers and fewer alternatives? |
| Specific pin | Leave blank | What appears underserved within walking distance of this shop? |
| Specific pin | Stationery shop | Which schools and competitors are nearby, and does the setup fit my budget? |

For example, a user has ₹5 lakh in Udhampur. Two mapped schools and no listed stationery shop could suggest an opportunity. A field visit might reveal an unlisted shop or a school that sells supplies on campus. WizardIQ should flag both possibilities before assigning confidence.

## System architecture

![WizardIQ architecture with the current account service in teal and future components in violet](docs/architecture.png)

[Scalable diagram](docs/architecture.svg) · [Editable Graphviz source](docs/architecture.dot)

### How account access works today

```mermaid
sequenceDiagram
    participant U as Swagger UI
    participant A as FastAPI
    participant D as MongoDB
    U->>A: Register name, email and password
    A->>D: Insert account with Argon2id hash
    D-->>A: Unique account ID
    A-->>U: Public profile
    U->>A: Log in
    A->>D: Find account by email
    A->>A: Verify password hash
    A-->>U: Signed JWT valid for 30 minutes
    U->>A: Request saved reports with token
    A->>A: Verify token and identify account
    A->>D: Filter reports by account ID
    D-->>A: Matching records
    A-->>U: Up to 50 recent reports
```

### Technology choices

| Component | Current implementation | Planned work |
|---|---|---|
| Interface | FastAPI Swagger UI | React, TypeScript, Tailwind, MapLibre |
| Accounts | Python, FastAPI, Argon2id, JWT | Account screens and session controls |
| Storage | MongoDB via PyMongo | GeoJSON points, town polygons and 2dsphere indexes |
| Recommendations | User-supplied summaries only | Budget filtering, competitor counts, demand indicators and transparent ranking |
| Learning | No training pipeline | Evaluate models only with sufficient permitted data |

### MongoDB collections

| Collection | Stored fields | Index |
|---|---|---|
| users | name, normalized email, password hash | unique email |
| history | owner, town, budget, idea, created | owner and newest first |
| reports | same search fields plus summary | owner and newest first |
| feedback | owner, town, business, experience, consent, created | owner and newest first |

Owner IDs come from verified tokens. Feedback consent covers storage only. Model training would require a separate opt-in. Track the source and freshness of future market data. Missing listings do not establish zero competition.

## Run on Windows

Install Python 3.12 and MongoDB Community Server. Start the local MongoDB service on port 27017. Compass is an optional viewer. Open PowerShell in the extracted folder containing this README.

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements-dev.txt
.\.venv\Scripts\python.exe -m pytest -q
```

The tests use an in-memory MongoDB substitute and run without a database service. Create the local configuration once.

```powershell
if (!(Test-Path .env)) {
  $secret = .\.venv\Scripts\python.exe -c "import secrets; print(secrets.token_hex(32))"
  (Get-Content .env.example) -replace '^JWT_SECRET=$', "JWT_SECRET=$secret" | Set-Content -Encoding ascii .env
}
.\.venv\Scripts\python.exe -m uvicorn backend.main:app --reload
```

Open [Swagger UI](http://127.0.0.1:8000/docs). Stop with Ctrl+C. If startup times out, check that MongoDB is running and MONGO_URI matches its address. Keep .env private.

## Try Module 1

In Swagger UI, expand each endpoint, choose **Try it out**, enter the sample JSON and select **Execute**. Use disposable test credentials.

1. Register with **POST /register**.

```json
{"name":"Demo Owner","email":"owner@example.com","password":"Example-only-0971"}
```

2. Use **POST /login** with the same email and password, omitting name. Copy the access_token value without quotes.
3. Click **Authorize**, paste the token alone, confirm and close. Use **GET /me** to check your profile.
4. Save a sample search with **POST /history** and retrieve it with **GET /history**.

```json
{"town":"Udhampur","budget":500000,"idea":"Tuck shop"}
```

5. Try the remaining operations.

| Endpoint | What to send |
|---|---|
| PATCH /me | A new name |
| POST /reports | Search fields plus a summary you write |
| GET /reports | No body |
| POST /feedback | Town, business, experience (Slow, Steady or Busy) and consent set to true |

Use a password between 12 and 128 characters. A duplicate email returns 409. Missing or expired credentials require a fresh login. Do not use real customer data in this local development build. Before public deployment add rate limiting, account recovery, revocation, HTTPS and database access controls.

## 18-day roadmap

| Days | Goal | Acceptance check |
|---|---|---|
| 1–4 | Accounts, database and dashboard foundation | Separate users see only their own records |
| 5–8 | Map, optional pin and town boundaries | Verify a known location and distinguish missing data from empty results |
| 9–12 | Competition, demand and budget scoring | Explain a recommendation and flag an over-budget idea |
| 13–16 | Custom ideas, consent, reports and optional ML baseline | Unknown ideas show uncertainty and every score has a reason |
| 17–18 | Integration, tests and demonstration | Run all four search modes from a clean setup |

The next integration milestone is connecting a React account screen to the API and testing against a real local MongoDB instance.
