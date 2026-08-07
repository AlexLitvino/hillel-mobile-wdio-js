describe("Registration tests", () => {

    beforeEach(async () => {
        //activate the app
        await driver.activateApp('com.hillelAuto');
        await $('//android.widget.TextView[@text="Sign up"]').click();
    })

    afterEach(async () => {
       // log out after successful test
        if (await $('//android.widget.TextView[@text="Garage"]').isDisplayed()) {
            await $('//android.widget.TextView[@text="My profile"]').click();
            await clickMenuItemByIndex(5);
        }
         //terminate the app
        await driver.terminateApp('com.hillelAuto');
    })

    async function fillRegistrationForm(name, lastName, email, password, reenterPassword){
        await $('//android.widget.ScrollView/android.view.ViewGroup/android.view.ViewGroup/android.widget.EditText[1]').setValue(name);
        await $('//android.widget.ScrollView/android.view.ViewGroup/android.view.ViewGroup/android.widget.EditText[2]').setValue(lastName);
        await $('//android.widget.ScrollView/android.view.ViewGroup/android.view.ViewGroup/android.widget.EditText[3]').setValue(email);
        await $('//android.widget.ScrollView/android.view.ViewGroup/android.view.ViewGroup/android.widget.EditText[4]').setValue(password);
        await $('//android.widget.ScrollView/android.view.ViewGroup/android.view.ViewGroup/android.widget.EditText[5]').setValue(reenterPassword);
        await $('//android.widget.TextView[@text="Register"]').click();
    }

    it("Empty name", async () => {
        await fillRegistrationForm('', 'lastName', 'email@test.com', 'Password123', 'Password123')
        await expect($('//android.widget.TextView[@text="Name is required"]')).toBeDisplayed();
    })

    it("Empty last name", async () => {
        await fillRegistrationForm('name', '', 'email@test.com', 'Password123', 'Password123')
        await expect($('//android.widget.TextView[@text="Last name is required"]')).toBeDisplayed();
    })    

    it("Empty email", async () => {
        await fillRegistrationForm('name', 'lastName', '', 'Password123', 'Password123')
        await expect($('//android.widget.TextView[@text="Email is required"]')).toBeDisplayed();
    })    

    it("Empty password", async () => {
        await fillRegistrationForm('name', 'lastName', 'email@test.com', '', 'Password123')
        await expect($('//android.widget.TextView[@text="Password is required"]')).toBeDisplayed();
    })        

    it("Empty password", async () => {
        await fillRegistrationForm('name', 'lastName', 'email@test.com', 'Password123', '')
        await expect($('//android.widget.TextView[@text="Re-enter Password is required"]')).toBeDisplayed();
    })     

})
