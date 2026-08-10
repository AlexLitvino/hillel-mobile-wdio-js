import { selectMenuItemByIndex } from "../../helpers/actions";
import { selectBrandDropdownMenuLocation, selectModelDropdownMenuLocation, myProfileMenuLocation } from "../../test-data/coordinates";

class GarageScreen{

    get screenTitle(){
        return $('//android.widget.TextView[@text="Garage"]')
    }

    get menuDropDown(){
        return $('//android.widget.TextView[@text="My profile"]');
    }

    get addNewCarButton(){
        return $('//android.widget.TextView[@text="Add Car"]');
    }

    get brandDropdown(){
        return $('(//android.widget.TextView[@text="Add a car"]/..//android.view.ViewGroup[@content-desc])[2]');
    }

    get modelDropdown(){
        return $('(//android.widget.TextView[@text="Add a car"]/..//android.view.ViewGroup[@content-desc])[3]');
    }

    get mileageField(){
        return $('//android.widget.EditText');
    }

    get addCarButton(){
        return $('//android.widget.TextView[@text="Add"]');
    }

    async lastAddedCarName(){
        return await $('(//android.view.ViewGroup)[8]/android.widget.TextView[1]').getAttribute('text');
    }

    async addCarByBrandAndModeIndexes(brandIndex,  modelIndex, mileage){
        await this.addNewCarButton.click();
        await this.brandDropdown.click();
        await this.selectBrandByIndex(brandIndex);
        await this.modelDropdown.click();
        await this.selectModelByIndex(modelIndex);
        await this.mileageField.setValue(mileage);
        await this.addCarButton.click();
    }

    async verifyLastAddedCar(brand, model){
        const carName = await this.lastAddedCarName();
        expect(carName).toContain(brand);
        expect(carName).toContain(model);
    }

    async selectBrandByIndex(index) {
        await selectMenuItemByIndex(index, 5, selectBrandDropdownMenuLocation);
    };
    
    async selectModelByIndex(index) {
        await selectMenuItemByIndex(index, 5, selectModelDropdownMenuLocation);
    };

   async clickMenuItemByIndex(index) {
        await selectMenuItemByIndex(index, 6, myProfileMenuLocation);
    };

    async logOutIfLoggedIn(){
        if (await this.screenTitle.isDisplayed()) {
            await this.menuDropDown.click();
            await this.clickMenuItemByIndex(5);
        }        
    }
}

export default new GarageScreen();
