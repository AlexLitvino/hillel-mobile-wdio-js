export async function activateApp(appPackage) {
    try {
        await driver.activateApp(appPackage);
    } catch(error){
        console.log(`Failed to activate app: ${error}`);
        throw error;
    }   
}

export async function closeApp(appPackage) {
    try {
        await driver.terminateApp(appPackage);
    } catch(error){
        console.log(`Failed to activate app: ${error}`);
        throw error;
    }   
}

export async function pauseApp(appPackage) {
    try {
        await driver.pause(appPackage);
    } catch(error){
        console.log(`Failed to pause app: ${error}`);
        throw error;
    }   
}