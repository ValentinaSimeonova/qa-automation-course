# QA Automation Environment Setup Guide

This guide is to varify QA automation development environment.

## Prerequisites

Make sure you have the following installed:

- Node.js 18.18+ (ESLint v9 requires Node 18.18 or newer)
- npm 9+
- VS Code (recommended) with ESLint and Prettier extensions
- ESLint - is an open source project that helps you find and fix problems with your JavaScript code.
- Prettier - a powerful code formatter
- JavaScript (ES6) Snippets

## Instalation Verification

To verify environment is set correctly:

1. Open terminal
2. Navigate to project foleder C:\Users\valen\Desktop\qa-automation-course
3. Run verification script: node verify-setup.js

## Troubleshooting

1. node: command not found --> Node.js is not installed or not added to PATH. Reinstall Node.js and restart your terminal.
2. VS Code does not recognize Node.js commands -->
   Solution: Restart VS Code after installing Node.js, or check your terminal settings inside VS Code.

```
lectures/
  01-development-env-basics/
    homework/
      foundation-demo.js               # Entry point / master script for the homework
      README.md                         # Homework-specific README or instructions (optional)
      task01/
        environment-setup-guide.md      # Task 1: environment setup documentation
        verify-setup.js                 # Task 1: verification script
      task02/
        environment-config.js           # Task 2: configuration helpers
        test-data-config.js             # Task 2: test data configuration
      task03/
        devtools-practice-log.md        # Task 3: notes / practice log
        test-execution-helpers.js       # Task 3: helper functions for execution
```
