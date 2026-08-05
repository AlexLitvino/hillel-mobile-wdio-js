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
Pixel_8
```

To start device run (with closed Android Studio)
```
emulator -avd Pixel_8
```

To package.json add command to scripts:
```
  "scripts": {
    "wdio": "wdio run ./wdio.conf.js",
    "start-emulator": "emulator -avd Pixel_8"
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
