describe("Native actions", () => {

    describe("Package - Multiple tests", () => {

        beforeEach(async () => {
            // activate the app
            //driver.execute('mobile: activateApp', {appId: 'io.appium.android.apis'});
            await driver.activateApp('io.appium.android.apis');
        })

        afterEach(async () => {
            // terminate the app
            //driver.execute('mobile: terminateApp', {appId: 'io.appium.android.apis'});
            await driver.terminateApp('io.appium.android.apis');
        })

        it("Test 1", async () => {
            await $('~App').click();
            await browser.pause(3000);
        })

        it("Test 2", async () => {
            await $('~Content').click();
            await browser.pause(3000);
        })

        it("Test 3", async () => {
            await $('~Graphics').click();
            await browser.pause(3000);
        })
        
    })

    it("Activity", async () => {
        // Start application from Alarm screen
        await driver.startActivity('io.appium.android.apis', '.app.AlarmController');
        await expect($('~This demonstrates how to schedule and handle one-shot and repeating alarms.')).toBeDisplayed();
        await browser.pause(3000);
    })

    it("Scroll by coordinates", async () => {
        await $('~Views').click();
        await driver.performActions([
            {
                type: 'pointer',
                id: 'finger1',
                parameters: { pointerType: 'touch' },
                actions: [
                    { type: 'pointerMove', duration: 0, x: 500, y: 1200 },
                    { type: 'pointerDown', button: 0 },
                    { type: 'pause', duration: 500 },
                    { type: 'pointerMove', duration: 1000, x: 500, y: 200 },
                    { type: 'pointerUp', button: 0 }
                ]
            }
        ]);
        await driver.releaseActions();
        await browser.pause(3000);
    })

    it("Scroll by elements", async () => {
        await $('~Views').click();
        const element = await $(`android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().text("Picker"));`);
        await element.click();
        await browser.pause(3000);
    })    

    it("Accept alert", async () => {
        await $('~App').click();
        await $('~Alert Dialogs').click();
        await $('~OK Cancel dialog with a message').click();
        await driver.acceptAlert();

        await browser.pause(3000);
    })    

    it("Dismiss alert", async () => {
        await $('~App').click();
        await $('~Alert Dialogs').click();
        await $('~OK Cancel dialog with a message').click();
        await driver.dismissAlert();

        await browser.pause(3000);
    })    

    it("Hide keyboard", async () => {
        await driver.startActivity('io.appium.android.apis', '.app.SearchInvoke');
        await $('id=io.appium.android.apis:id/txt_query_prefill').click();
        await browser.pause(2000);
        await driver.hideKeyboard();
        await browser.pause(3000);
    })        
})

describe("Native actions homework", () => {

    it("Scroll by coordinates", async () => {
        await $('~Views').click();
        while(!await $('~WebView3').isDisplayed()){
            await driver.performActions([
                {
                    type: 'pointer',
                    id: 'finger1',
                    parameters: { pointerType: 'touch' },
                    actions: [
                        { type: 'pointerMove', duration: 0, x: 500, y: 2114 },
                        { type: 'pointerDown', button: 0 },
                        { type: 'pause', duration: 500 },
                        { type: 'pointerMove', duration: 1000, x: 500, y: 275 },
                        { type: 'pointerUp', button: 0 }
                    ]
                }
            ]);
            await driver.releaseActions();
        }
        driver.pause(3000);
    })

    it.only("Scroll to element", async () => {
        await $('~Views').click();
        const element = await $(`android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().text("WebView3"));`);
        await browser.pause(3000);
    })
})
