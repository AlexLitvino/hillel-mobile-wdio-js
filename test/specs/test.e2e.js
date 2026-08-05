import { browser, driver, expect } from '@wdio/globals'

describe('First test', () => {
    it('test example', async () => {
        await browser.pause(10000);
        // await driver.pause(5000);
    })
})
