## Assignment #3 Events List Locators and Text Assertions

## Tools:

1. Nodejs
2. npm
3. vscode

---

## Folder creation:

1. Create an "Event-List-Locators-And-Text-Assertions" folder 
```
    mkdir Event-List-Locators-And-Text-Assertions
```

2. Go to Event-List-Locators-And-Text-Assertions folder 
```
    cd Event-List-Locators-And-Text-Assertions
```

---

## Installing playwright:

1. Command to Install playwright in the Event-List-Locators-And-Text-Assertions folder
```
    npm init playwright@latest
```

## Response to installer questions:

1. Do you want to use TypeScript or JavaScript? **Javascript**  
2. Where to put your end-to-end tests? **tests** Location to store the *.spec.ts/ *.spec.js test files  
3. Add a GitHub Actions workflow? (Y/n) **true** Creates the github action playwright.yml file.  
4. Install Playwright browsers (can be done manually via 'npx playwright install')? (Y/n) **true**  This downloads Chromium, Firefox and WebKit engines.  

---

## Following file and folders are generated:

Event-List-Locators-And-Text-Assertions  
  .github/workflows/playwright.yml  
  node_modules  
  tests/example.spec.js  
  playwright.config.js  
  package-lock.json  
  package.json  
  .gitignore  

---

## Tests:
The test scripts created are saved in the ./tests folder.

1. tests\LocatorStrategiesAndAssertions.spec.js

## To Run the test:

1. npx playwright test  
-- Runs all the test in headless mode and for all the projects in playwright.config.js file

2. npx playwright test tests/LocatorStrategiesAndAssertions.spec.js  
-- Runs the specific test.

3. npx playwright show-report  
-- opens the generate html report

4. npx playwright test --project=chromium --headed  
-- Runs all the tests in chromium project and in headed mode (browser is visible)