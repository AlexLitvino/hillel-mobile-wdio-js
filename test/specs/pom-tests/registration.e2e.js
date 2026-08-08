import GarageScreen from "../../page-objects/screens/GarageScreen";
import HomeScreen from "../../page-objects/screens/HomeScreen";
import SignUpForm from "../../page-objects/forms/SignUpForm";

describe("Registration tests", () => {

    beforeEach(async () => {
        //activate the app
        await driver.activateApp('com.hillelAuto');
        await HomeScreen.openSignUpForm();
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

    it("Empty name", async () => {
        await SignUpForm.fillRegistrationForm('', 'lastName', 'email@test.com', 'Password123', 'Password123')
        await expect(SignUpForm.emptyNameErrorMessage).toBeDisplayed();
    })

    it("Empty last name", async () => {
        await SignUpForm.fillRegistrationForm('name', '', 'email@test.com', 'Password123', 'Password123')
        await expect(SignUpForm.emptyLastNameErrorMessage).toBeDisplayed();
    })    

    it("Empty email", async () => {
        await SignUpForm.fillRegistrationForm('name', 'lastName', '', 'Password123', 'Password123')
        await expect(SignUpForm.emptyEmailErrorMessage).toBeDisplayed();
    })    

    it("Empty password", async () => {
        await SignUpForm.fillRegistrationForm('name', 'lastName', 'email@test.com', '', 'Password123')
        await expect(SignUpForm.emptyPasswordErrorMessage).toBeDisplayed();
    })        

    it("Empty re-enter password", async () => {
        await SignUpForm.fillRegistrationForm('name', 'lastName', 'email@test.com', 'Password123', '')
        await expect(SignUpForm.emptyReenterPasswordErrorMessage).toBeDisplayed();
    })     

})
