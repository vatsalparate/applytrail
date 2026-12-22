\# Code0 Usage Documentation



This document describes how Code0 was used during the development of ApplyTrail, a MERN stack job application tracker.



Code0 assisted with understanding the starter project, planning the application architecture, identifying configuration issues, preparing implementation plans, and reviewing code.



\## Development Activities



| Activity | How Code0 helped | What I verified | Outcome |

|---|---|---|---|

| Explored the starter project | Listed folders and read existing project files | Compared the structure with VS Code Explorer | Understood the existing project structure |

| Planned the backend | Proposed the Mongoose model, Express routes, API structure, and file organization | Reviewed the plan and narrowed it to the required implementation steps | Approved backend plan |

| Checked MongoDB configuration | Identified a duplicated `MONGO\_URI=` prefix in the MongoDB connection configuration | Opened `.env` and corrected the MongoDB connection string | Corrected the MongoDB URI configuration |

| Planned validation and error handling | Suggested required-field validation, status validation, URL validation, ObjectId checks, appropriate HTTP responses, and centralized error handling | Reviewed the proposed validation cases | Established backend validation requirements |

| Attempted the backend build | Tried to carry out the approved implementation plan, but edits were refused after approval | Checked whether the expected files had changed | Implementation attempt remained unresolved; code was handled separately |

| Planned the frontend | Proposed a React and Vite frontend with application forms, API integration, editing, deletion, and status-based listing | Reviewed the proposed component structure and workflow | Established the frontend implementation plan |

| Prepared test cases | Suggested tests for application CRUD operations, validation, and API behavior using the Node.js test runner and Supertest | Reviewed the test files; did not independently verify a passing test run | Test cases were prepared, but successful execution was not confirmed |

| Reviewed the code | Used code review and bug-investigation workflows to identify potential issues | Examined relevant code and changes | Helped identify areas requiring correction or further verification |



\## Code0 Workflows Used



The following Code0 workflows were used during development:



\- \*\*Planned Mode:\*\* Used to understand the existing project and plan backend and frontend architecture before implementation.

\- \*\*Normal Mode:\*\* Used to inspect configuration and review existing code.

\- \*\*Test Writer Agent:\*\* Used to prepare backend test cases.

\- \*\*PR Reviewer Agent:\*\* Used to review code changes and identify potential problems.

\- \*\*Bug Hunter:\*\* Used as a workflow for investigating errors and debugging issues.



\## Configuration Issue Identified



One of the configuration issues identified during development involved the MongoDB connection string.



The connection configuration contained an incorrectly duplicated `MONGO\_URI=` prefix.



The expected format was:



```env

MONGO\_URI=mongodb+srv://username:password@cluster-url/database-name

```



The `.env` configuration was inspected and corrected. Actual database connectivity should only be considered verified when a successful connection has been observed.



\## Verification and Limitations



\- Project structure was inspected using Code0 and VS Code.

\- Backend and frontend plans were reviewed.

\- MongoDB URI configuration was corrected.

\- Test files were prepared, but a successful test run was not independently confirmed.

\- The attempted Code0 implementation did not complete as expected, so implementation changes were handled separately.

\- No claim is made that every proposed workflow or feature was independently tested.



\## Conclusion



Code0 was used as a development assistance tool throughout the ApplyTrail project. It helped with project exploration, architecture planning, configuration troubleshooting, test preparation, and code review.



The development process also involved manually inspecting project files and checking configuration changes to ensure that the final repository documentation accurately reflects the work performed.

