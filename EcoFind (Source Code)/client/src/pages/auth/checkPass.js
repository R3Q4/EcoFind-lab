import React from 'react'

// Check password conditions 
export const checkPasswordConditions = (password) => {
    const checks = {
        length: password.length >= 8,                      // minimum length of 8 characters
        lowercase: /[a-z]/.test(password),                 // has lowercase
        uppercase: /[A-Z]/.test(password),                 // has uppercase
        number: /\d/.test(password),                       // has number
        symbol: /[!@#$%^&*(),.?":{}|<>]/.test(password),  // has special characters
    }
    // Password validity section 
    const score = Object.values(checks).filter(Boolean).length //checks number of conditions satisfied
    return { checks, score } //returns results of score 
}



const getStrengthColor = (score) => {
    if (score <= 2) return 'bg-red-500'                      // weak password
    if (score === 3 || score === 4) return 'bg-yellow-400'   //average password
    if (score === 5) return 'bg-green-500'                   // strong password
    return 'bg-gray-300'
}



const checkPass = ({ password }) => {
    if (!password) return null

    const { checks, score } = checkPasswordConditions(password)
    
    {/* Rules for password in account creation*/}
    const rules = [
    { key: 'length', label: 'At least 8 characters' },
    { key: 'lowercase', label: 'At least one lowercase letter' },
    { key: 'uppercase', label: 'At least one uppercase letter' },
    { key: 'number', label: 'At least one number' },
    { key: 'symbol', label: 'At least one symbol (!@#$%^&* etc.)' },
    ]

    return (
        <div className="mt-2 transition">
            <div className='w-full bg-gray-300 h-3 rounded'>
                <div
                    className={`h-3 rounded ${getStrengthColor(score)}`}
                    style={{ width: `${(score / 5) * 100}%` }}
                ></div>
            </div>

            <p className='mt-1 text-sm text-gray-700'>
                {score <= 2 && 'Weak'}
                {(score === 3 || score === 4) && 'Medium'}
                {score === 5 && 'Strong'}
            </p>


            <ul className='mt-2 text-sm'>
            {rules.map(rule => (
                <li
                key={rule.key}
                className={`${checks[rule.key] ? 'text-green-600' : 'text-red-600'} flex items-center gap-1`}
                >
                <span className="material-symbols-outlined">
                    {checks[rule.key] ? 'check' : 'close'}
                </span>
                {rule.label}
                </li>
            ))}
            </ul>
        </div>
    )
}

export default checkPass
