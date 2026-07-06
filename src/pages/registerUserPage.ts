import { Locator, Page } from '@playwright/test';

export class registerUserPage {
    public page: Page;
    public homeSigninButton: Locator;
    public username: Locator;
    public password: Locator;
    public signUpButton: Locator;
    public enterAccountDetails: Locator;

    constructor(page: Page) {
        this.page = page;
        this.homeSigninButton = page.getByText(' Signup / Login');
        this.username = page.getByPlaceholder('Name');
        this.password = page.locator('[data-qa="signup-email"]');
        this.signUpButton = page.getByRole('button', { name: 'Signup' });
        this.enterAccountDetails = page.getByText('Enter Account Information');
    }

    titleRadio(titleText: string): Locator {
        return this.page.getByLabel(titleText, { exact: false });
    }
}