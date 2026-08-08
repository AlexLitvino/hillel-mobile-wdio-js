class HomeScreen {

    get signInButton(){
        return $('//android.widget.TextView[@text="Sign in"]')
    }

    get signUpButton(){
        return $('//android.widget.TextView[@text="Sign up"]')
    }

    async openSignInForm(){
        await this.signInButton.click();
    }

    async openSignUpForm(){
        await this.signUpButton.click();
    }
}

export default new HomeScreen();
