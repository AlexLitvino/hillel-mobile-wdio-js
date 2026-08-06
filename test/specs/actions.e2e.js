import { browser, driver, expect } from '@wdio/globals'

describe('Click', () => {
    it('Accessibility ID', async () => {
        await $("~App").click();
        await $("~Device Admin").click();
        await driver.pause(5000);
    })

    it('Get text', async () => {
        console.log(await $('~Accessibility').getText());
        expect($('~Accessibility')).toHaveText("Accessibility");
        expect($('~Accessibility')).toHaveAttr("text", "Accessibility");
        await driver.pause(5000);
    })    

    it('Dropdown', async () => {
        await $('~App').click();
        await $('~Menu').click();
        await $('~Inflate from XML').click();

        await $('id=android:id/text1').click();
        await $('//android.widget.CheckedTextView[@resource-id="android:id/text1" and @text="Order"]').click();

        await expect($('android.widget.ListView')).not.toBeExisting();
        await expect($('id=android:id/text1')).toHaveText('Order');

        await driver.pause(5000);
    })    

    it('Radiobuttons and checkboxes', async () => {
        await $('~Views').click();
        await $('~Controls').click();
        await $('~2. Dark Theme').click();

        await expect($('id=io.appium.android.apis:id/check1')).toHaveAttr('checked', 'false')
        await $('id=io.appium.android.apis:id/check1').click();
        await expect($('id=io.appium.android.apis:id/check1')).toHaveAttr('checked', 'true')

        await driver.pause(5000);
    })    

    it('Multiple elements', async () => {
        const elements = await $$('android.widget.TextView');
        for (const element of elements){
            console.log(await element.getText());
        }

        await driver.pause(5000);
    })    

    it.only('Waits', async () => {
        await $('~Views').click();
        await $('~Chronometer').click();
        await $('~Start').click();
        await $('~5 seconds').waitForDisplayed();
        await $('~Stop').click();

        await driver.pause(5000);
    })       

})