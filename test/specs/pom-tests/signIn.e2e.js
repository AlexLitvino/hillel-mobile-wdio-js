    import HomeScreen from "../../page-objects/screens/HomeScreen";
    import SignInForm from "../../page-objects/forms/SignInForm";
    import SignUpForm from "../../page-objects/forms/SignUpForm";
    import ForgotPasswordForm from "../../page-objects/forms/ForgotPasswordForm";
    import GarageScreen from "../../page-objects/screens/GarageScreen";
    
    const clickMenuItemByIndex = async (index) => {
        const { width: screenWidth, height: screenHeight } = await driver.getWindowRect(); // Отримаємо розміри екрану
        const menuTopY = Math.floor(screenHeight * 0.07);  // 7% від висоти екрану
        const menuBottomY = Math.floor(screenHeight * 0.33); // 33% від висоти екрану
        const menuLeftX = Math.floor(screenWidth * 0.61);   // 61% від висоти екрану
        const menuRightX = Math.floor(screenWidth * 0.98);  // 98% від ширини екрану

        // Висота пункту меню
        const menuItemHeight = Math.floor((menuBottomY - menuTopY) / 6);

        // Середнє значення від ширини меню
        const clickX = menuLeftX + Math.floor((menuRightX - menuLeftX) / 2);

        // Формула для пункту меню за індексом, розраховане по ширині меню
        const clickY = menuTopY + index * menuItemHeight + Math.floor(menuItemHeight / 2);
        await driver.action('pointer').move(clickX, clickY)
            .down()
            .pause(100)
            .up()
            .perform();
    };


describe("Log In tests", () => {

    beforeEach(async () => {
        //activate the app
        await driver.activateApp('com.hillelAuto');
        await HomeScreen.openSignInForm();
    })

    afterEach(async () => {
       // log out after successful test
        if (await GarageScreen.screenTitle.isDisplayed()) {
            await GarageScreen.menuDropDown.click();
            await clickMenuItemByIndex(5);
        }
         //terminate the app
        await driver.terminateApp('com.hillelAuto');
    })

    it("Login with correct credentials", async () => {
        await SignInForm.setEmail("aleksey.litvinov+user3@testqa.com")
        await SignInForm.setPassword("Password123");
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
