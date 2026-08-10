    import HomeScreen from "../../page-objects/screens/HomeScreen";
    import SignInForm from "../../page-objects/forms/SignInForm";
    import SignUpForm from "../../page-objects/forms/SignUpForm";
    import ForgotPasswordForm from "../../page-objects/forms/ForgotPasswordForm";
    import GarageScreen from "../../page-objects/screens/GarageScreen";
    import { activateApp, closeApp } from "../../helpers/appStatesHelper";
    import { users } from "../../test-data/credentials";

describe("Log In tests", () => {

    beforeEach(async () => {
        //activate the app
        await activateApp('com.hillelAuto');
        await HomeScreen.openSignInForm();
    })

    afterEach(async () => {
        // log out after successful test
        GarageScreen.logOutIfLoggedIn();
        //terminate the app
        await closeApp('com.hillelAuto');
    })

    it("Login with correct credentials", async () => {
        await SignInForm.setEmail(users.mainUser.email)
        await SignInForm.setPassword(users.mainUser.password);
        await SignInForm.clickLoginButton();

        await expect(GarageScreen.screenTitle).toBeDisplayed();        
    })

    it("Login with incorrect credentials", async () => {
        await SignInForm.setEmail("test@test.com")
        await SignInForm.setPassword("1234567890");
        await SignInForm.clickLoginButton();

        await expect(SignInForm.wrongDataMessage).toBeDisplayed();
    })

    it("Login without email", async () => {
        await SignInForm.setEmail("")
        await SignInForm.setPassword("1234567890");
        await SignInForm.clickLoginButton();
        
        await expect(SignInForm.emptyEmailErrorMessage).toBeDisplayed();        
    })

    it("Login without password", async () => {
        await SignInForm.setEmail("test@test.com")
        await SignInForm.setPassword("");
        await SignInForm.clickLoginButton();

        await expect(SignInForm.emptyPasswordErrorMessage).toBeDisplayed();        
    })

    it("Opening registration popup", async () => {
        await SignInForm.clickRegistrationButton();

        await expect(SignUpForm.formTitle).toBeDisplayed();        
    })

    it("Opening forgot password popup", async () => {
        await SignInForm.clickForgotPasswordButton();
        
        await expect(ForgotPasswordForm.formTitle).toBeDisplayed();        
    })    

})
