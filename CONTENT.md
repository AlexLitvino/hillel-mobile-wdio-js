# 14 Детальний огляд Appium+Capabilities +Emulator (Android)
Install WDIO to project
```
npm init wdio@latest
```

Set mobile testing and Appium as service

Set capabilities in config file:
```
    capabilities: [{
        // capabilities for local Appium web tests on an Android Emulator
        platformName: 'Android',
        //browserName: 'Chrome',
        'appium:deviceName': 'Pixel 8',
        'appium:platformVersion': '14.0',
        'appium:automationName': 'UiAutomator2',
        'appium:app': './app/apk-prod.apk'
    }],
```

In Android Studio create Pixel 8 with Android 14 (API 34.0)

Before test run, emulator should be started

To see emulators run command:
```
emulator -list-avds
Pixel_4
```

To start device run (with closed Android Studio)
```
emulator -avd Pixel_4
```

To package.json add command to scripts:
```
  "scripts": {
    "wdio": "wdio run ./wdio.conf.js",
    "start-emulator": "emulator -avd Pixel_4"
  }
```

To start emulator run:
```
npm run start-emulator
```

To see list of connected devices run:
```
adb devices
```

Applications for testing
https://github.com/Hillel-QA-Auto-Group8/wdio-appium-mobile-course-apps


# 15 Пошук елементів(Android)
Change device from Pixel 8 to Pixel 4 because app is not clickable on Pixel 8.

Start Appium server
```
appium
```

Capabilities for Appium Inspector:
```
{
  "platformName": "Android",
  "appium:deviceName": "Pixel 4",
  "appium:platformVersion": "14.0",
  "appium:automationName": "UiAutomator2"
}
```

Install ApiDemos-debug.apk app to practice actions.

Android locators:
- accessibility id ($('~<ACCESIBILITY_ID>'))
- resource-id (might be the same for several elements) ($('id=<RESOURCE_ID>'))(only for Android)
- class name ($('<CLASS_NAME>'))
- XPath ($('<XPath>'))
- UI Selector (native for Android)($('android=<UI SELECTOR>'))

Run test
```
npx wdio run ./wdio.conf.js --spec ./test/specs/search.e2e.js
```

Application for practice
https://github.com/appium/appium/blob/master/packages/appium/sample-code/apps/ApiDemos-debug.apk

Alternative repository with applications
https://github.com/Hillel-QA-Auto-Group8/wdio-appium-mobile-course-apps

UiSelector
https://developer.android.com/reference/androidx/test/uiautomator/UiSelector


# 16 Екшени з елементами (Android)
click()
getText()
setValue()

To work with checkboxes and radiobuttons use click().

Waits:
- waitForDisplayed()
- waitForClickable()
- waitForEnabled()
- waitForExist()
- waitForStable()
