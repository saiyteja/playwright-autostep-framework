import { test as base, createBdd } from 'playwright-bdd';
import { registerUserPage } from '../pages/registerUserPage';
import { registerUserAction } from '../actions/registerUserAction';

/**
 * 1. Your Custom @autoStep Decorator Declaration
 */
export function autoStep(pattern: string) {
    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        // This is a decorative signature. Our pre-build compiler script 
        // will scan this pattern and map it directly to the test runner.
    };
}

/**
 * 2. The Unified Test Context (Bypasses Circular Requires)
 */
export class TestContext {
    public registerUserPage: registerUserPage;
    public registerUserAction: registerUserAction;

    constructor(page: any) {
        // Initialize the Page Object first, then pass it straight to your Actions
        this.registerUserPage = new registerUserPage(page);
        this.registerUserAction = new registerUserAction(this.registerUserPage);
    }
}

export const test = base.extend<{ testContext: TestContext }>({
    testContext: async ({ page }, use) => {
        await use(new TestContext(page));
    },
});

export const bdd = createBdd(test);