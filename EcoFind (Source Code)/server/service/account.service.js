/*
 * AccountService handles business logic related to account retrieval,
 * filtering, and administrative elevation. It interacts with the
 * accounts and users data layer and manages transactions where needed.
*/

import pool from '../config/database.js'
import accountDao from '../dao/accounts.dao.js'
import userDao from '../dao/users.dao.js'

// Helper function to check if account matches provided keywords
const matchKeywords = (account, keywords) => {
    if (!keywords) return true

    const keywordsArr = [].concat(keywords).flatMap(k => k.split(','))
    return keywordsArr.every(kw => 
        account.username.toLowerCase().includes(kw.toLowerCase()) || 
        account.email.toLowerCase().includes(kw.toLowerCase())
    )
}

// Service class to manage user account
class AccountService {
    // retrieve accounts optimally filtered by keywords
    async retrieve(keywords) {
        const accounts =  await accountDao.retrieve()
        const filtered_accounts = accounts.filter(account => matchKeywords(account, keywords))

        const result = filtered_accounts.map(({ id, username, role }) => ({ id, username, role }))
        return result
    }

    // Elevate user from account to admin
    async elevateToAdmin(id) {
        let connection
        try {
            connection = await pool.getConnection()

            await connection.beginTransaction()

            await accountDao.update(id, 'role', 'admin', connection)
            await userDao.delete(id, connection)
            await ownerDao.delete(id, connection)

            await connection.commit()
        } catch (err) {
            if (connection) await connection.rollback()
            throw new Error("Elevation operation failed")
        } finally {
            if (connection) connection.release()
        }
    }
}

export default new AccountService()
