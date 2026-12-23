# Playwright interview

Set UI_BASE_URL and/or API_BASE_URL in .env to the full URLs you need.
USERNAME and PASSWORD are optional. Read them with process.env. Keep .env private.
You can also replace the URL expressions in your tests with absolute URL strings.

- UI — edit tests/ui/example.spec.ts or copy it to another .spec.ts file. Use page for navigation and actions, then add an expect assertion.
- API — edit tests/api/example.spec.ts or copy it to another .spec.ts file. Use request for HTTP calls and assert the response.
- Change test.skip to test when ready. Chromium opens visibly for UI tests. The request fixture alone runs without a browser.

## Commands

    npm test
    npm run test:ui
    npm run test:api
    npx playwright test tests/ui/example.spec.ts
    npm run test:debug -- tests/ui/example.spec.ts
    npm run typecheck
    npx playwright codegen https://example.com
    npm run report

Debug opens Inspector for stepping through actions. Replace the Codegen URL with your target, interact with the page and copy useful actions into your test. The HTML report shows the latest run.
