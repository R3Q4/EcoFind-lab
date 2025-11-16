import validator from 'validator'

// minimum conditions for Password
export const verifyPassword = (password) => {
    const passwordOptions = {
        minLength: 8,
        minLowercase: 1, 
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1,
    }

    return validator.isStrongPassword(password, passwordOptions)
}

// Verifying email is valid format
export const verifyEmail = (email) => {

    return validator.isEmail(email)
}
