# Weekly progress

## Week 1 (Dec 16 - Dec 22)

- **Goal:** repository set up, minimal API running, first scanner (exposed keys) started.
    

### Done

#### December 17 — NOrionDev (Backend)

- Synchronized the local repository with the remote main branch.
    
- Created and pushed the `feature/backend-scan-models` branch.
    
- Configured the Python virtual environment.
    
- Installed backend dependencies.
    
- Verified the existing API tests: 3/3 passed.
    
- Reviewed the project structure.
    

#### December 21 — NOrionDev (Backend)

**Branch:** `feature/scan-contract-fixtures`

##### Backend development

- Synchronized the local repository with the latest main branch.
- Reviewed the frontend implementation and existing TypeScript models.
- Proposed the [v0.1 API contract](api-contract.md).
- Implemented Pydantic request and response models.
- Defined severity levels and scan status types.
- Added response consistency validation.
- Created five JSON fixtures for frontend development.
- Implemented a standalone Mock API using FastAPI.
- Configured local CORS support for the frontend mock environment.

##### Testing and validation

| Test | Result |
|------|--------|
| Backend automated tests | 11/11 passed |
| Main API manual validation | Passed |
| Mock API success scenario | Passed |
| Frontend and Mock API integration | Passed for success |
| Findings rendering | Passed |
| Severity grouping | Passed |
| Recommendations rendering | Passed |

##### Local development environment

| Service | Port | Status |
|---------|------|--------|
| FastAPI Backend | 8000 | Running locally |
| FastAPI Mock API | 8001 | Running locally |
| React + Vite | 5173 | Running locally |

##### Integration milestone

Successfully tested the frontend against the Mock API
using the existing frontend implementation.

The interface correctly displayed:

- Completed scan status.
- Two simulated findings.
- Medium and informational severity levels.
- Finding descriptions and recommendations.

The main API still returns `not_implemented`.
All demonstrated findings are fictional.

### Next

#### Frontend — Harsh

- Review the proposed API contract.
- Test the five available mock scenarios.
- Validate empty states and error handling.
- Review mobile responsiveness.
- Report any missing fields or integration requirements.

#### Backend — NOrionDev

- Resume development on December 28.
- Continue backend architecture and implementation.
- Expand automated test coverage.
- Prepare the main API for frontend integration.

#### Shared objectives

- Review and finalize the API contract.
- Validate frontend and backend compatibility.
- Target initial backend integration during the
  second week of January 2027.

### Coordination

Frontend development can continue independently
using the [Mock API documentation](api-contract.md).

The next integration milestone will focus on
connecting the frontend to the main backend.
