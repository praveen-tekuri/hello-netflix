
export const checkValidData = (email, password, fullName, isSignInForm) => {
    
    if(!isSignInForm){
        const isFullNameValid = /^[a-zA-Z]+(?:[\s'-][a-zA-Z]+)*$/.test(fullName?.trim());
        if(!isFullNameValid) return "Please enter valid full Name"
    }
    
    const isEmailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
    const isPasswordValid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);

    if(!isEmailValid) return "Invalid Email Id";
    if(!isPasswordValid) return "Invalid password";

    return null;
}