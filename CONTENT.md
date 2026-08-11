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
- click()
- getText()
- setValue()

To work with checkboxes and radiobuttons use click().

Waits:
- waitForDisplayed()
- waitForClickable()
- waitForEnabled()
- waitForExist()
- waitForStable()


# 17 Native Actions (Android)
Commands that not supported by WebDriverIO, could be run via command:
```
driver.execute('mobile: <command>', { options });
```

Commands could also be visible in Appium Inspector, Commands tab.

After finishing test, it stays on the same page before running new test.
So need activate app before test, and terminate after test.

But when running tests between different files, app will restart.

Need before and after each:
```
        beforeEach(async () => {
            // activate the app
            driver.execute('mobile: activateApp', {appId: 'io.appium.android.apis'});
            //driver.activateApp('io.appium.android.apis');
        })

        afterEach(async () => {
            // terminate the app
            driver.execute('mobile: terminateApp', {appId: 'io.appium.android.apis'});
            // driver.terminateApp('io.appium.android.apis');
        })
```

Run getCurrentPackage from Commands in Appium Inspector to get package name (appId).
Got "io.appium.android.apis"

To start application from specific screen, use startActivity(appId, activity).
Activity you could get from Appium Inspector command - GetCurrentActivity.
```
driver.startActivity('io.appium.android.apis', '.app.AlarmController');
```

Scrolling by coordinates:
```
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
```

Scrolling to element (with text 'Picker'):
```
        const element = await $(`android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().text("Picker"));`);
        await element.click();
```

Accepting or dismissing alert (or click could be used). Accept - for primary button.
```
await driver.acceptAlert();
await driver.dismissAlert();
```

Hiding keyboard:
```
await driver.hideKeyboard();
```

Dragging and dropping elements:
```
const source = await $('source-selector');
const target = await $('target-selector');
await source.dragAndDrop(target);
```

Execute Mobile Command
https://appium.github.io/appium.io/docs/en/commands/mobile-command/

Execute Mobile Command
https://appium.readthedocs.io/en/latest/en/commands/mobile-command/

Perform Actions (for example for scrolls by coordinates)
https://github.com/jlipps/simple-wd-spec#perform-actions


# 18 Практика (Android)
Run tests
```
npx wdio run ./wdio.conf.js --spec ./test/specs/signIn.e2e.js
npx wdio run ./wdio.conf.js --spec ./test/specs/garage.e2e.js
```


# 19 Реалізація POM (Android)
Run tests
```
npx wdio run ./wdio.conf.js --spec ./test/specs/pom-tests/signIn.e2e.js
npx wdio run ./wdio.conf.js --spec ./test/specs/pom-tests/garage.e2e.js
npx wdio run ./wdio.conf.js --spec ./test/specs/pom-tests/registration.e2e.js
```


# 20 Детальний огляд Appium + Capabilities (iOS)
During WDIO installation choose iOS.

Capabilities for iOS
```
capabilities: [{
    platformName: 'iOS',
    deviceName: 'iPhone 16',
    automationName: 'XCUITest',  // Використовується для автоматизації Android
    app: '/path/to/app.apk',  // Шлях до вашого APK-файлу
}],
```

Simulator is started via application Simulator or command `open -a Simulator.app`


# 21 Пошук Елементів (iOS)
Application for practice - UIKitCatalog
https://github.com/appium/ios-uicatalog

Locators:
- ID (name attribute) ($('id=<NAME>'))
- XPath ($('<XPath>'))
- Name (same as ID)
- Class Name (type attribute) ($('TYPE'))
- Accessibility ID ($('~<ACCESSIBILITY_ID>'))
- Predicate String ($('-ios predicate string:<PREDICATE_STRING>))
- Class Chain ($('-ios class chain:<CLASS_CHAIN>'))

Predicate String
https://github.com/facebookarchive/WebDriverAgent/wiki/Predicate-Queries-Construction-Rules

Class Chain
https://github.com/facebookarchive/WebDriverAgent/wiki/Class-Chain-Queries-Construction-Rules


# 22 Екшни із елементами (iOS)
- click()
- setValue()
- getValue() / getText() 

## Picker Wheel
XCUIElementTypePickerWheel use setValue().  
To check value use getValue / getText.  
You could use addValue() method - it rotates wheel on specified number of steps.  

## Sliders
XCUIElementTypeSlider  
Sliders works the same way as wheels via setValue / getValue / getText

If value was set via setValue(0.25), toHaveText(25%) could fail as will return 26%. It is peculiarity for iOS.
### How to handle this
- verify with tolerance
- set in the loop (set until specified value is set)
- acting via native actions (tapping and dropping)


# 23 Native Actions (iOS)
bundleId App for activateApp and terminateApp can't be taken via Appium Inspector for iOS.
You should go to directory with app and run command:
`osascript -e 'id of app "./UIKitCatalog.app"'`

To work with sliders:
- Set slider to 0
- perform actions with sliding
```
const sliderX = 18;
const sliderY = 166;
const sliderWidth = 392;
const sliderHeight = 31;

const targetPercentage = 90; // бажаний рівень
const targetX = sliderX + (sliderWidth * (targetPercentage / 100));
const targetY = sliderY + (sliderHeight / 2);

await driver.action('pointer')
    .move({ duration: 0, x: sliderX + 20, y: sliderY + sliderHeight / 2 })
    .down({ button: 0 })
    .pause(500)
    .move({ duration: 1000, x: targetX, y: targetY })
    .up({ button: 0 })
    .perform();
```

Setting slider in the loop:
```
let count = 0;
while(await $('<SLIDER>').getText() !== '50%' && count <= 10){
    console.log('DEBUG: ' + await $('<SLIDER>').getText)
    await $('<SLIDER>').setValue(0.5);
    count++;
}
```


# 24 Практика (iOS)
`driver.hideKeyboard` not always stable on iOS, so you could click Return button on keyboard.
It could be implemented in POM method clickLoginButton
```
async clickLoginButton(){
    if($('<RETURN_BUTTON>').isDisplayed()){
        $('<RETURN_BUTTON>').click()
    }
    $('<LOGIN_BUTTON>').click();
}
```


# 25 POM для мобайлу (iOS)


# 26 Оптимізація коду та хелпери (Android)


# 27 Підключення та взаємодія з реальним Android
On the phone Settings -> System -> Developer Options -> USB Debugging

Run command to get device name
```
adb devices
```
In capabilities change deviceName and platformVersion.

Elements should be on screen view to be verifiable. If element is not visible, need to scroll to that element.


# 28 Підключення та взаємодія з реальним iPhone
Turn on Developer mode on device.
Turn on Developer mode for account ID.

Turn on on device:  
Settings -> Developer -> Enable UI Automation

Manually install WebDriverAgent on device.
Double click on node_modules/appium/appium-xcuitest-driver/node_modules/appium-webdriveragent/WebDriverAgent.xcodeproj
Sign it.
Start it (to install to device).

To connect device, find its UDID ("appium:udid").

To install application, need ask developers to add UDID for profile.

For simulators use .app
For real devices use .ipa

Device Preparation
https://appium.github.io/appium-xcuitest-driver/latest/getting-started/device-setup/

Real Device Configuration
https://appium.github.io/appium-xcuitest-driver/6.2/preparation/real-device-config/


# 29 Інтеграція з Browserstack
Register on Browserstack (it's payable, but has free trial).
Select automation (App automate).
Update config (new service will be sued, browserstack instead of appium).
Add credentials and desired capabilities.
Upload application, and change path to generated.
Fix orientation issue in scripts.
For driver.action need set perform({skipRelease: true}) for BrowserStack.

Appium Inspector could work with BrowserStack/

Welcome to Automate
https://www.browserstack.com/docs/automate/selenium/getting-started

Browserstack Service
https://webdriver.io/docs/browserstack-service/

Debug app orientation issues
https://www.browserstack.com/docs/app-automate/appium/troubleshooting/app-orientation-issues


# 30 CI/CD - Запуск тестів у GitHub Actions
Install dotenv
```
npm i dotenv
```

Create .env file:
```
BROWSERSTACK_USERNAME=my_user_name
BROWSERSTACK_ACCESS_KEY=my_access_key
```

To wdio.conf.js add:
```
import "dotenv/config";
```

Create .github/workflows/appium-wdio-workflow.yaml
```
name: Run WDIO + Appium Tests on BrowserStack

on:
  push:
    branches:
      - main
  pull_request:

jobs:
  wdio-tests:
    runs-on: ubuntu-latest

    env:
      BROWSERSTACK_USERNAME: ${{ secrets.BROWSERSTACK_USERNAME }}
      BROWSERSTACK_ACCESS_KEY: ${{ secrets.BROWSERSTACK_ACCESS_KEY }}

    steps:
    - name: Checkout Code
      uses: actions/checkout@v3

    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: 20

    - name: Install Dependencies
      run: npm install

    - name: Run WDIO Tests
      run: npm run test:browserstack
```


# 31 Репортери WDIO + репорти на CI/CD
Reporters:
- spec
- dot
- allure

WebDriver.io reporters
https://webdriver.io/docs/allure-reporter
