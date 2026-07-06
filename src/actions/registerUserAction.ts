import { expect } from "@playwright/test";
import { registerUserPage } from "../pages/registerUserPage";
import { autoStep } from "../fixtures/stepsCore";

export class registerUserAction {
    private rs: registerUserPage;

    constructor(rs: registerUserPage) {
        this.rs = rs;
    }

    @autoStep("the user is on the home page")
    async verifyOnHome(): Promise<void> {
        await this.rs.page.goto("https://automationexercise.com/");
    }

    @autoStep("the user clicks on the signup button")
    async clickOnSignin(): Promise<void> {
        await this.rs.homeSigninButton.click();
    }

    @autoStep("the user enters {string} and {string}")
    async enterUserDetails(userName: string, email: string): Promise<void> {
        await this.rs.username.fill(userName);
        await this.rs.password.fill(email);
    }

    @autoStep("clicks on the Register button")
    async clickONsigninButton(): Promise<void> {
        await this.rs.signUpButton.click();
    }

    @autoStep("the user should be registered successfully")
    async registerpage(): Promise<void> {
        await expect(this.rs.enterAccountDetails).toBeVisible();
    }

    @autoStep("user click on the {string} in the gender checkbox")
    async selectGender(title: string): Promise<void> {
        await this.rs.titleRadio(title).check();
    }
}