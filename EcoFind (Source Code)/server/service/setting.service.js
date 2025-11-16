/*
 * SettingService handles all user account and profile management,
 * including retrieving and updating profile information,
 * changing username, email, password, profile picture, privacy settings,
 * and deleting accounts.
 *
 * This service interacts with:
 *  - accountsDao: account-related data
 *  - usersDao: user-related data
 *  - bcrypt: password hashing
 *  - jwt: token verification
 *  - mailer utility: sending notifications for changes
 *  - blacklister: invalidating tokens on sensitive changes
*/

import bcrypt from 'bcrypt'
import dotenv from 'dotenv'
import jwt from 'jsonwebtoken'

import pool from '../config/database.js'
import accountsDao from '../dao/accounts.dao.js'
import usersDao from '../dao/users.dao.js'
import { verifyPassword, verifyEmail } from '../utilities/validator.js'
import { blacklistToken } from '../utilities/blacklister.js'
import { send } from '../utilities/mailer.js'

dotenv.config()
/*
 - Service handling user account settings, profile updates, 
 - credential changes, and account deletion.
 */

class SettingService {
    // retrieve account of a user
    async retrieveInfo(user_id){
        await accountsDao.retrieveInfo(user_id)
        return result
    }
    
    // updates username and gender for a user
    async updateUser(user_id, username, gender){
        const fieldsToUpdate = {}
        if (username) {fieldsToUpdate.username = username}
        if (gender) {fieldsToUpdate.gender = gender}

        const result = await accountsDao.updateInfo(user_id, fieldsToUpdate)
        return this.retrieveProfile(user_id)
    }
    
    // Updates user profile picture
    async changePic(user_id, pic){
        await accountsDao.updatePic(user_id, pic)
    }
    
    // Fetches Profile picture for a user
    async retrievePic(user_id){
        const result = await accountsDao.retrievePic(user_id, true)
        return (result && result.length >0) ? result[0] : null
    }

    // Updates username directly 
    async updatedUsername(user_id, updatedUsername){
        const result = await accountsDao.changeUsername(user_id, updatedUsername)
        return result
    }

    // Retrieves user's username
    async retrieveUsername(user_id){
        const result = await accountsDao.retrieveUsername(user_id)
        return result
    }

    // Retrieves user's full profile
    async retrieveProfile(user_id){
        const pic = await accountsDao.retrievePic(user_id)
        const username = await accountsDao.retrieveUsername(user_id)
        const gender = await accountsDao.retrieveGender(user_id)
        const profile = {
            pic: pic|| null,
            username: username, 
            gender : gender
        }
        return profile
    }

    // Updates username and email based on fields
    async changeFields(id, updatedDetails) {
        if (updatedDetails.username) {
            await this.changeUsername(id, updatedDetails.username)
        } 

        if (updatedDetails.email) {
            await this.changeEmail(id, updatedDetails.email)
        }
    }

    async changeFieldsUser(id, updatedDetails) {
        await this.changeFields(id, updatedDetails)

        if (updatedDetails.privacyBool && typeof updatedDetails.privacyBool == 'boolean') {
            await this.changePrivacy(id, updatedDetails.privacyBool)
        }
    }

    // changes username of a user
    async changeUsername(id, new_username) {
        const existing = await accountsDao.retrieveByUsername(new_username)
        
        if (existing) {
            throw new Error("The username is already taken")
        }

        await accountsDao.update(id, 'username', new_username)
    }

    // changes user's email after validation
    async changeEmail(id, new_email) {
        const validEmail = verifyEmail(new_email) 

        if (!validEmail) {
            throw new Error("Invalid Email")
        }

        const existing = await accountsDao.retrieveByEmail(new_email)

        if (existing) {
            throw new Error("The email is already taken")
        }

        await accountsDao.update(id, 'email', new_email)
    }

    // changes a user password and sends email notification
    async changePassword(id, old_password, new_password, token) {
        const user = await accountsDao.retrieveById(id)
        if (!user || !(await bcrypt.compare(old_password, user.password))) {
            const error = new Error("Invalid Credentials")
            error.status = 401
            throw error
        }

        const validPassword = verifyPassword(new_password) 

        if (!validPassword) {
            throw new Error("Invalid Password")
        }

        const rounds = parseInt(process.env.BCRYPT_ROUNDS, 10) || 10
        const hashedPassword = await bcrypt.hash(new_password, rounds)
        const affectedRows = await accountsDao.update(id, 'password', hashedPassword)

        if (affectedRows > 0) {
            blacklistToken(token)

            const Email_Sub = 'Automatic Email for Password Change'
            const Email_Msg = 'Hello! Your password has been changed recently.'

            try {
                await send(user.email, Email_Sub, Email_Msg)
            } catch (err) {
                throw new Error('Failed to send an email. Password has been changed.')
            }
        }
    }
    
    async changePrivacy(id, privacyBool) {
        await usersDao.update(id, 'privacy', privacyBool)
    }

    // deletes a user account
    async deleteAccount(user_id, token) {
        try {
            const email = await accountsDao.retrieveEmail(user_id)
            const link = `http://localhost:5000/settings/deleteAccount?token=${token}`
            const Email_Sub = 'Automatic Email for Deleting Account'
            const Email_Msg = `Click on the following link to delete your account`
        
            // Delete account email using 
            // sends account deletion confirmation email
            await send(email, link, Email_Sub, Email_Msg)
            return true
        } catch (err) {
            return false
        } 
        
    }

    // confirms delete using signed JWT token
    async confirmDelete(token) {
        try{
            console.log("SS")
            const decoded = jwt.verify(token, process.env.JWT_SECRET)
            const userId = decoded.id
            console.log(userId)
            await accountsDao.delete(userId)
            await accountsDao.confirmDelete(userId) 
            return true   
        }
        catch (err) { return false}

    }
}

export default new SettingService()
