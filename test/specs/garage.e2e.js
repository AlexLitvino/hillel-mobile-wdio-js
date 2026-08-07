    const selectBrandByIndex = async (index) => {
        const { width: screenWidth, height: screenHeight } = await driver.getWindowRect();

        const menuTopY = Math.floor(screenHeight * (790 / screenHeight));
        const menuBottomY = Math.floor(screenHeight * (1325 / screenHeight));
        const menuLeftX = Math.floor(screenWidth * (105 / screenWidth));
        const menuRightX = Math.floor(screenWidth * (970 / screenWidth));

        const menuItemHeight = Math.floor((menuBottomY - menuTopY) / 5);
        const clickX = menuLeftX + Math.floor((menuRightX - menuLeftX) / 2);
        const clickY = menuTopY + index * menuItemHeight + Math.floor(menuItemHeight / 2);

        await driver.action('pointer').move(clickX, clickY)
            .down()
            .pause(100)
            .up()
            .perform();
    };
    
        const selectModelByIndex = async (index) => {
        const { width: screenWidth, height: screenHeight } = await driver.getWindowRect();

        const menuTopY = Math.floor(screenHeight * (1050 / screenHeight));
        const menuBottomY = Math.floor(screenHeight * (1575 / screenHeight));
        const menuLeftX = Math.floor(screenWidth * (105 / screenWidth));
        const menuRightX = Math.floor(screenWidth * (970 / screenWidth));

        const menuItemHeight = Math.floor((menuBottomY - menuTopY) / 5);
        const clickX = menuLeftX + Math.floor((menuRightX - menuLeftX) / 2);
        const clickY = menuTopY + index * menuItemHeight + Math.floor(menuItemHeight / 2);
        await driver.action('pointer').move(clickX, clickY)
            .down()
            .pause(100)
            .up()
            .perform();
    };

describe("Garage tests", () => {

    before(async () => {
        await $('//android.widget.TextView[@text="Sign in"]').click();
        await $('//android.widget.TextView[@text="Email"]/following-sibling::android.widget.EditText[1]').setValue("aleksey.litvinov+user3@testqa.com");
        await $('//android.widget.TextView[@text="Email"]/following-sibling::android.widget.EditText[2]').setValue("Password123");
        await $('//android.widget.TextView[@text="Login"]').click();
        await expect($('//android.widget.TextView[@text="Garage"]')).toBeDisplayed();    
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
        await $('//android.widget.TextView[@text="Add Car"]').click();
        
        await $('~Audi').click();
        await selectBrandByIndex(1);

        await $('~3').click();
        await selectModelByIndex(1);

        await $('//android.widget.EditText').setValue(999);
        await $('//android.widget.TextView[@text="Add"]').click();

        // String 'BMW 5' contains special whitespace
        // await expect($('(//android.view.ViewGroup)[8]/android.widget.TextView[1]')).toHaveText('BMW 5');
        const text = await $('(//android.view.ViewGroup)[8]/android.widget.TextView[1]').getAttribute('text');
        expect(text).toContain('BMW');
        expect(text).toContain('5');
    })

    it("Add car - Ford Fiesta", async () => {
        await $('//android.widget.TextView[@text="Add Car"]').click();

        await $('~Audi').click();
        await selectBrandByIndex(2);

        // Fiesta is default value for model of Ford brand

        await $('//android.widget.EditText').setValue(999);
        await $('//android.widget.TextView[@text="Add"]').click();

        const text = await $('(//android.view.ViewGroup)[8]/android.widget.TextView[1]').getAttribute('text');
        expect(text).toContain('Ford');
        expect(text).toContain('Fiesta');        
    })
    
    it("Add car - Audi Q7", async () => {
        await $('//android.widget.TextView[@text="Add Car"]').click();
        
        // Audi is default value for brand

        await $('~TT').click();
        await selectModelByIndex(2);

        await $('//android.widget.EditText').setValue(999);
        await $('//android.widget.TextView[@text="Add"]').click();

        // String 'BMW 5' contains special whitespace
        // await expect($('(//android.view.ViewGroup)[8]/android.widget.TextView[1]')).toHaveText('BMW 5');
        const text = await $('(//android.view.ViewGroup)[8]/android.widget.TextView[1]').getAttribute('text');
        expect(text).toContain('Audi');
        expect(text).toContain('Q7');        
    })

    it("Add car - Fiat Panda", async () => {
        await $('//android.widget.TextView[@text="Add Car"]').click();
        
        await $('~Audi').click();
        await selectBrandByIndex(4);

        await $('~Palio').click();
        await selectModelByIndex(2);

        await $('//android.widget.EditText').setValue(999);
        await $('//android.widget.TextView[@text="Add"]').click();

        const text = await $('(//android.view.ViewGroup)[8]/android.widget.TextView[1]').getAttribute('text');
        expect(text).toContain('Fiat');
        expect(text).toContain('Panda');
    })
    
})
