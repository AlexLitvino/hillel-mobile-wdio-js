import { browser, driver, expect } from '@wdio/globals'

describe('Search', () => {
    it('Accessibility ID', async () => {
        await $("~App").click();
        await $("~Device Admin").click();
        await driver.pause(5000);
    })

    it('Resource ID', async () => {
        await expect($('id=android:id/action_bar')).toBeDisplayed();
        await driver.pause(5000);
    })    

    it('Class name', async () => {
        const elements = await $$('android.widget.TextView');
        expect(elements).toBeElementsArrayOfSize(13);
        await driver.pause(5000);
    })
    
    it('XPath', async () => {
        await $('//android.widget.TextView[@content-desc="Media"]').click();
        await $('(//android.widget.TextView)[2]').click();
        await driver.pause(5000);
    })  

    it.only('UI Selector', async () => {
        await $('android=new UiSelector().text("NFC")').click();
        await driver.pause(5000);
    })      
})