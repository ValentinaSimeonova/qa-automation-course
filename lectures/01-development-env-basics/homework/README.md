**Project Title**: "QA Automation Course Workspace"
**Description** A learning repository for the QA Automation Academy. It contains lecture materials, examples, practice tasks, and homework guidelines to help you build a solid foundation in JavaScript and testing workflows.
**Prerequisites**:
Node.js 18.18+ (ESLint v9 requires Node 18.18 or newer)
npm 9+
VS Code (recommended) with ESLint and Prettier extensions
Setup:
**Setup Instructions**
npm install
Open in VS Code and install the recommended extensions when prompted.
**Usage** Run the foundation demo script:

node foundation-demo.js

**Verify environment and configuration**:

node verify-setup.js
node test-data-config.js
node test-execution-helpers.js

**Project Structure**

```
Top-level layout and where to look for things:

lectures/
	01-development-env-basics/
		examples/                 # Small runnable JS examples from the lecture
			02-javascript-variables.js
			03-javascript-functions.js
			04-devtools-practice.md
		homework/                 # Homework brief for this lecture
			lecture-01-homework.md
		practice/                 # Practice tasks and helper functions
			first-test-functions.js

resources/
	lecture-01/                 # Extra reading, tips, and settings
		extensions-settings.md
		lecture-01.md
		npm-npx.md

homework-submission-guide.md  # Branch/PR workflow, folder structure, naming
eslint.config.mjs             # ESLint flat config (ES Modules)
package.json                  # Dev tooling (ESLint, Prettier); type: module
LICENSE
```
