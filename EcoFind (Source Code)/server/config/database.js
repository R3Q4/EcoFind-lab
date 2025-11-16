import mysql from 'mysql2/promise'

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
})

// // Using Virtual Machine Database for Testing
// const pool = mysql.createPool({
//     host: '10.96.188.234',
//     user: 'eco_user',
//     password: 'eco_pass',
//     database: 'ecofinddb'
// })


export default pool;