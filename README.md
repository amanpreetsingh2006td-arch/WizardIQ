<p align="center">
  <img src="docs/wizardiq.png" width="400" alt="WizardIQ">
</p>

<h1 align="center">WizardIQ</h1>

<h3 align="center">
AI-Powered Business Opportunity & Location Intelligence Platform
</h3>

<p align="center">
  <b>Intelligence Beyond the Obvious.</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-TypeScript-61DAFB?logo=react&logoColor=white">
  <img src="https://img.shields.io/badge/Python-FastAPI-009688?logo=fastapi&logoColor=white">
  <img src="https://img.shields.io/badge/Database-MongoDB-47A248?logo=mongodb&logoColor=white">
  <img src="https://img.shields.io/badge/Authentication-JWT-purple">
  <img src="https://img.shields.io/badge/Status-In%20Development-orange">
</p>

---

## 📌 Project Overview

WizardIQ is an intelligent business opportunity and location
recommendation platform designed to help entrepreneurs identify
suitable business opportunities based on geographical location,
investment capacity, customer demand and market competition.

The platform aims to combine geospatial analysis, business
analytics and machine learning to support informed business
decisions.

WizardIQ aims to answer four fundamental questions.

- What business should I start?
- Where should I establish my business?
- How much investment will I require?
- How can I identify underserved markets?

---

## 🚀 Current Development Status

### Module 1 — User Authentication ✅

The authentication module has been implemented and tested
locally using React, FastAPI and MongoDB.

| Feature | Status |
|---------|--------|
| User Registration | ✅ Completed |
| User Login | ✅ Completed |
| JWT Authentication | ✅ Completed |
| Argon2id Password Hashing | ✅ Completed |
| MongoDB Integration | ✅ Completed |
| Duplicate Email Prevention | ✅ Completed |
| Invalid Password Handling | ✅ Completed |
| User Profile Retrieval | ✅ Completed |
| Logout Functionality | ✅ Completed |
| React and FastAPI Integration | ✅ Completed |
| Responsive Authentication UI | ✅ Implemented |
| Search History API | ✅ Implemented |
| Saved Reports API | ✅ Implemented |
| Business Feedback API | ✅ Implemented |

### Module 2 — Location Intelligence

Next development milestone.

- [ ] Interactive geographical maps
- [ ] Country, state and town selection
- [ ] Whole-town business analysis
- [ ] Optional precise location selection
- [ ] Street and lane search
- [ ] Draggable location pin
- [ ] Radius-based location analysis
- [ ] Nearby business discovery
- [ ] MongoDB geospatial indexing

---

## 🎯 Problem Statement

Entrepreneurs often face difficulties when starting a new
business due to limited access to reliable local market data.

Common challenges include:

- Selecting a suitable business location
- Identifying customer demand
- Understanding existing competition
- Managing investment limitations
- Discovering missing business categories
- Estimating business feasibility

WizardIQ aims to address these challenges through data-driven
business recommendations and geographical intelligence.

---

## 💡 Proposed Features

### 1. Business Opportunity Finder

Recommends suitable business categories according to the
selected location and available investment.

### 2. Location Recommendation

Identifies suitable geographical areas for a user's preferred
business category.

### 3. Market Gap Detection

Identifies missing or underserved business categories by
analysing available demand and supply indicators.

### 4. Competitor Analysis

Analyses nearby businesses, competitor density, geographical
distance and available customer satisfaction indicators.

### 5. Investment Analysis

Evaluates business feasibility according to:

- Available investment
- Equipment cost
- Rental expenses
- Initial inventory
- Infrastructure cost
- Working capital

### 6. Footfall Analysis

Estimates customer activity and potential operating hours
where sufficient permitted data is available.

### 7. Custom Business Idea Analysis

Allows users to select an existing business category or
manually enter their own business idea.

### 8. AI-Powered Recommendations

Future machine learning models will analyse permitted datasets
and verified business information to improve recommendation
quality.

---

## 🗺️ Business Recommendation Modes

| Location | Business Idea | Expected Recommendation |
|----------|---------------|-------------------------|
| Entire Town | Not specified | Suitable businesses and localities |
| Entire Town | Tuck Shop | Suitable areas for a tuck shop |
| Specific Location | Not specified | Suitable business for that location |
| Specific Location | Stationery Shop | Business feasibility analysis |

Investment capacity will be considered in all four modes.

### Example Scenario

Suppose a user has an investment budget of ₹5,00,000 and
wants to establish a business in Udhampur.

The system identifies a locality containing multiple schools
with limited mapped stationery shops.

WizardIQ could suggest investigating a stationery and
photocopy business after evaluating:

- Potential student demand
- Existing competitors
- Distance to alternative shops
- Investment requirements
- Location accessibility

Missing business listings will require verification before
concluding that a market opportunity exists.

---

## 🏗️ System Architecture

![WizardIQ System Architecture](docs/architecture.png)

[View Scalable Architecture](docs/architecture.svg)

[View Graphviz Source](docs/architecture.dot)

The architecture represents the overall project vision,
including implemented and planned components.

---

## 🔄 Application Workflow

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Authentication]
    C --> D[Business Dashboard]

    D --> E[Location Selection]
    D --> F[Investment Budget]
    D --> G[Business Preference]

    E --> H[FastAPI Backend]
    F --> H
    G --> H

    H --> I[(MongoDB)]
    H --> J[Data Processing Engine]

    J --> K[Market Gap Detection]
    J --> L[Competitor Analysis]
    J --> M[Investment Analysis]

    K --> N[Recommendation Engine]
    L --> N
    M --> N

    N --> O[Business Ranking]
    O --> P[Business Intelligence Report]
    P --> Q[Interactive Dashboard]
```

---

## 🔐 Authentication Architecture

The authentication module uses JWT-based authentication
and Argon2id password hashing.

```mermaid
sequenceDiagram
    participant U as User
    participant R as React Frontend
    participant F as FastAPI
    participant M as MongoDB

    U->>R: Enter registration details
    R->>F: POST /register
    F->>F: Validate input and hash password
    F->>M: Insert user document

    alt Account created
        M-->>F: Return user ID
        F-->>R: 201 Created
        R-->>U: Registration successful
    else Duplicate email
        M-->>F: Duplicate key error
        F-->>R: 409 Conflict
        R-->>U: Email already registered
    end

    U->>R: Enter login credentials
    R->>F: POST /login
    F->>M: Retrieve user account
    M-->>F: Return account details
    F->>F: Verify password hash

    alt Valid credentials
        F-->>R: Generate JWT access token
        R->>F: GET /me with JWT
        F->>F: Validate JWT
        F->>M: Retrieve user profile
        M-->>F: Return profile
        F-->>R: Authenticated user details
        R-->>U: Display profile
    else Invalid credentials
        F-->>R: 401 Unauthorized
        R-->>U: Invalid email or password
    end
```

### Security Features

- Argon2id password hashing
- JWT-based authentication
- Protected API endpoints
- Unique email indexing
- Input validation using Pydantic
- Environment-based secret configuration
- Invalid credential handling
- User-specific database queries
- Access tokens with 30-minute expiration
- In-memory frontend token storage

Logout clears the frontend token. Server-side token
revocation is planned for future development.

---

## 🛠️ Technology Stack

| Component | Technology | Status |
|-----------|------------|--------|
| Frontend | React | Implemented |
| Programming Language | TypeScript | Implemented |
| Styling | CSS3 | Implemented |
| Development Server | Vite | Implemented |
| Icons | Lucide React | Implemented |
| API Communication | Axios | Implemented |
| Backend | Python FastAPI | Implemented |
| Database | MongoDB | Implemented |
| Database Driver | PyMongo | Implemented |
| Authentication | JWT | Implemented |
| Password Hashing | Argon2id | Implemented |
| Data Validation | Pydantic | Implemented |
| API Documentation | Swagger UI | Implemented |
| Testing | Pytest | Implemented |
| Version Control | Git and GitHub | Implemented |
| Maps | MapLibre and OpenStreetMap | Planned |
| Geospatial Indexing | MongoDB 2dsphere | Planned |
| Data Analysis | Pandas and NumPy | Planned |
| Machine Learning | Scikit-learn and XGBoost | Planned |
| Geospatial Processing | GeoPandas | Planned |

---

## 📂 Project Structure

```text
WizardIQ/
│
├── backend/
│   ├── __init__.py
│   ├── main.py
│   └── test_accounts.py
│
├── frontend/
│   ├── public/
│   │   └── wizardiq.png
│   │
│   ├── src/
│   │   ├── assets/
│   │   │
│   │   ├── pages/
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   └── Profile.tsx
│   │   │
│   │   ├── services/
│   │   │   ├── api.ts
│   │   │   └── authService.ts
│   │   │
│   │   ├── styles/
│   │   │   ├── auth.css
│   │   │   └── global.css
│   │   │
│   │   ├── App.tsx
│   │   └── main.tsx
│   │
│   ├── package.json
│   ├── package-lock.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── docs/
│   ├── architecture.png
│   ├── architecture.svg
│   ├── architecture.dot
│   ├── wizardiq.png
│   └── GITHUB.md
│
├── .env.example
├── .gitignore
├── README.md
├── requirements.txt
└── requirements-dev.txt
```

---

## 🗄️ Database Design

WizardIQ uses MongoDB as its primary database.

### Database Name

```text
wizardiq
```

### Existing Collections

| Collection | Purpose |
|------------|---------|
| users | Registered user accounts |
| history | User search history |
| reports | Saved business reports |
| feedback | Voluntary business feedback |

### Planned Collections

| Collection | Purpose |
|------------|---------|
| businesses | Existing business information |
| locations | Geographical data |
| demographics | Population information |
| investment_costs | Business setup expenses |
| recommendations | Generated recommendations |
| footfall_data | Customer activity information |
| business_categories | Business classifications |

### Sample User Document

```json
{
    "_id": "generated_object_id",
    "name": "Demo User",
    "email": "demo@example.com",
    "password_hash": "argon2id_password_hash"
}
```

Passwords are stored as hashes.

### Planned Geospatial Document

```json
{
    "business_name": "Example Stationery",
    "category": "Stationery",
    "city": "Udhampur",
    "location": {
        "type": "Point",
        "coordinates": [75.137, 32.916]
    }
}
```

GeoJSON coordinates follow longitude and latitude order.

---

## ⚙️ Installation and Setup

### Prerequisites

- Python 3.12 or a compatible version
- Node.js
- npm
- MongoDB Community Server
- Git
- MongoDB Compass (optional)

### 1. Clone the Repository

```bash
git clone https://github.com/amanpreetsingh2006td-arch/WizardIQ.git
cd WizardIQ
```

### 2. Create Python Virtual Environment

```powershell
py -m venv .venv
```

### 3. Install Backend Dependencies

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements-dev.txt
```

### 4. Configure Environment Variables

Create a local `.env` file using `.env.example`.

```powershell
if (!(Test-Path .env)) {
    $secret = .\.venv\Scripts\python.exe -c "import secrets; print(secrets.token_hex(32))"
    (Get-Content .env.example) -replace '^JWT_SECRET=$', "JWT_SECRET=$secret" | Set-Content -Encoding ascii .env
}
```

Environment configuration example:

```env
MONGO_URI=mongodb://127.0.0.1:27017
MONGO_DB=wizardiq
JWT_SECRET=your_generated_secret_key
```

Never commit the actual `.env` file to GitHub.

### 5. Verify MongoDB Service

```powershell
Get-Service MongoDB
```

MongoDB should be running on port 27017.

### 6. Start Backend Server

```powershell
.\.venv\Scripts\python.exe -m uvicorn backend.main:app --reload
```

Backend documentation:

http://127.0.0.1:8000/docs

### 7. Start Frontend Server

Open a second terminal from the project root.

```powershell
cd frontend
npm install
npm run dev
```

Frontend application:

http://localhost:5173

Keep both terminals running while using the application.

---

## 🔌 API Endpoints

| Method | Endpoint | Description | Authentication |
|--------|----------|-------------|----------------|
| POST | /register | Register new user | No |
| POST | /login | Authenticate user | No |
| GET | /me | Retrieve user profile | Yes |
| PATCH | /me | Update profile name | Yes |
| POST | /history | Save search history | Yes |
| GET | /history | Retrieve search history | Yes |
| POST | /reports | Save business report | Yes |
| GET | /reports | Retrieve saved reports | Yes |
| POST | /feedback | Submit business feedback | Yes |

Interactive API documentation is available through Swagger UI.

---

## 🧪 Testing

### Automated Backend Testing

Run the following command from the project root.

```powershell
.\.venv\Scripts\python.exe -m pytest -q
```

Automated tests use an in-memory MongoDB substitute.

### Manual Integration Testing

| Test Case | Expected Result | Status |
|-----------|-----------------|--------|
| New user registration | Account created | ✅ Passed |
| Existing email registration | Duplicate email rejected | ✅ Passed |
| Correct login credentials | Authentication successful | ✅ Passed |
| Incorrect password | Invalid credentials message | ✅ Passed |
| Valid JWT | Profile retrieved | ✅ Passed |
| Invalid authentication | Access denied | ✅ Passed |
| Logout | Return to login page | ✅ Passed |
| MongoDB storage | User document stored | ✅ Passed |

---

## 🧠 Proposed Recommendation Algorithm

The initial recommendation engine will use a weighted
scoring approach.

| Parameter | Proposed Weight |
|-----------|-----------------|
| Customer Demand | 25% |
| Market Gap | 20% |
| Competition | 15% |
| Investment Feasibility | 15% |
| Location Accessibility | 10% |
| Footfall | 10% |
| Customer Satisfaction Gaps | 5% |
| **Total** | **100%** |

These weights are provisional and will be evaluated using
reliable datasets.

Budget constraints and insufficient data will be handled
separately from the suitability score.

---

## 🤖 Machine Learning Roadmap

```mermaid
flowchart TD
    A[Open and Licensed Datasets] --> B[Data Cleaning]
    B --> C[Feature Engineering]
    C --> D[Model Training]
    D --> E[Model Evaluation]
    E --> F{Acceptable Performance}

    F -->|No| C
    F -->|Yes| G[Model Deployment]

    G --> H[Business Recommendations]
    H --> I[Voluntary User Feedback]
    I --> J[Training Consent and Verification]
    J --> K[(Verified Dataset)]
    K --> B
```

### Proposed Machine Learning Techniques

- K-Means Clustering
- Random Forest
- XGBoost
- Regression Analysis
- Natural Language Processing
- Time-Series Forecasting
- Anomaly Detection

Models will be introduced when sufficient reliable and
permitted training data is available.

---

## 📅 18-Day Development Roadmap

| Day | Development Task | Status |
|-----|------------------|--------|
| 1 | Project planning and architecture | ✅ Completed |
| 2 | Frontend, backend and authentication | ✅ Completed |
| 3 | Dashboard development | ⏳ Upcoming |
| 4 | Interactive map integration | ⏳ Upcoming |
| 5 | Precise location selection | ⏳ Planned |
| 6 | Radius and geographical analysis | ⏳ Planned |
| 7 | Business data collection | ⏳ Planned |
| 8 | Data cleaning and classification | ⏳ Planned |
| 9 | Market gap detection | ⏳ Planned |
| 10 | Competitor analysis | ⏳ Planned |
| 11 | Investment analysis | ⏳ Planned |
| 12 | Recommendation engine | ⏳ Planned |
| 13 | Machine learning baseline | ⏳ Planned |
| 14 | Custom business idea processing | ⏳ Planned |
| 15 | Feedback and activity analysis | ⏳ Planned |
| 16 | Reports and AI assistant | ⏳ Planned |
| 17 | Testing and optimization | ⏳ Planned |
| 18 | Deployment preparation and documentation | ⏳ Planned |

---

## 📈 Development Progress

- [x] Project Planning
- [x] System Architecture
- [x] GitHub Repository Setup
- [x] React Frontend Setup
- [x] FastAPI Backend
- [x] MongoDB Integration
- [x] User Authentication
- [x] JWT Authorization
- [x] Frontend and Backend Integration
- [ ] Business Dashboard
- [ ] Interactive Maps
- [ ] Geospatial Analysis
- [ ] Market Gap Detection
- [ ] Competitor Intelligence
- [ ] Investment Analysis
- [ ] Recommendation Engine
- [ ] Machine Learning Integration
- [ ] AI Business Assistant
- [ ] Deployment

---

## 🔮 Future Enhancements

- Business comparison dashboard
- Interactive geographical heatmaps
- Business profitability estimation
- Seasonal demand forecasting
- Multilingual support
- AI-powered business assistant
- Downloadable PDF reports
- Verified business owner feedback
- Mobile application
- Containerized deployment

---

## 📊 Data Privacy and Reliability

WizardIQ aims to use open, licensed and appropriately
permitted datasets for business analysis.

- Business owner feedback will be voluntary.
- Model training will require appropriate data permissions.
- Financial predictions will include assumptions and limitations.
- Missing business listings will require verification.
- Personal information will be protected.
- Market recommendations will include supporting evidence.
- Real customer data should not be used during local testing.

---

## 👨‍💻 Developer

**Amanpreet Singh Rissem**

B.Tech — Computer Science and Engineering

Graphic Era Deemed to be University, Dehradun

[GitHub Profile](https://github.com/amanpreetsingh2006td-arch)

---

## Project Status

**Under Active Development**

Current Milestone — Module 1 Authentication Completed

Next Milestone — Module 2 Location Intelligence

---

<p align="center">
  <b>WizardIQ</b>
  <br>
  Right Business. Right Place. Right Investment.
</p>