import HomeScreen from "../../page-objects/screens/HomeScreen";
import SignInForm from "../../page-objects/forms/SignInForm";
import GarageScreen from "../../page-objects/screens/GarageScreen";

describe("Garage tests", () => {

    before(async () => {
        await HomeScreen.openSignInForm();
        await SignInForm.setEmail('aleksey.litvinov+user3@testqa.com');
        await SignInForm.setPassword('Password123');
        await SignInForm.clickLoginButton();
        await expect(GarageScreen.screenTitle).toBeDisplayed();   
    })

    beforeEach(async () => {
        //activate the app
        await driver.activateApp('com.hillelAuto');
    })

    afterEach(async () => {
        //terminate the app
        await driver.terminateApp('com.hillelAuto');
    })

    it("Add car - BMW 5", async () => {
        await GarageScreen.addCarByBrandAndModeIndexes(1, 1, 999);
        await GarageScreen.verifyLastAddedCar('BMW', '5');
    })

    it("Add car - Ford Fiesta", async () => {       
        await GarageScreen.addCarByBrandAndModeIndexes(2, 0, 999);
        await GarageScreen.verifyLastAddedCar('Ford', 'Fiesta');
    })
    
    it("Add car - Audi Q7", async () => {
        await GarageScreen.addCarByBrandAndModeIndexes(0, 2, 999);
        await GarageScreen.verifyLastAddedCar('Audi', 'Q7');
    })

    it("Add car - Fiat Panda", async () => {
        await GarageScreen.addCarByBrandAndModeIndexes(4, 2, 999);
        await GarageScreen.verifyLastAddedCar('Fiat', 'Panda');
    })
    
})
