class SignUpForm{
    get formTitle(){
        return $('//android.widget.TextView[@text="Register"]')
    }

    get nameField(){
        return $('//android.widget.ScrollView/android.view.ViewGroup/android.view.ViewGroup/android.widget.EditText[1]');
    }

    get lastNameField(){
        return $('//android.widget.ScrollView/android.view.ViewGroup/android.view.ViewGroup/android.widget.EditText[2]');
    }

    get emailField(){
        return $('//android.widget.ScrollView/android.view.ViewGroup/android.view.ViewGroup/android.widget.EditText[3]');
    }    

    get passwordField(){
        return $('//android.widget.ScrollView/android.view.ViewGroup/android.view.ViewGroup/android.widget.EditText[4]');
    }
    
    get reenterPasswordField(){
        return $('//android.widget.ScrollView/android.view.ViewGroup/android.view.ViewGroup/android.widget.EditText[5]');
    }

    get registerButton(){
        return $('//android.widget.TextView[@text="Register"]');
    }

    get emptyNameErrorMessage(){
        return $('//android.widget.TextView[@text="Name is required"]');
    }
    
    get emptyLastNameErrorMessage(){
        return $('//android.widget.TextView[@text="Last name is required"]');
    }

    get emptyEmailErrorMessage(){
        return $('//android.widget.TextView[@text="Email is required"]');
    }

    get emptyPasswordErrorMessage(){
        return $('//android.widget.TextView[@text="Password is required"]');
    }

    get emptyReenterPasswordErrorMessage(){
        return $('//android.widget.TextView[@text="Re-enter Password is required"]');
    }    
    
    async fillRegistrationForm(name, lastName, email, password, reenterPassword){
        await this.nameField.setValue(name);
        await this.lastNameField.setValue(lastName);
        await this.emailField.setValue(email);
        await this.passwordField.setValue(password);
        await this.reenterPasswordField.setValue(reenterPassword);
        await this.registerButton.click();
    }    
}

export default new SignUpForm();
