import AccountService from '../service/account.service.js'


/**
 * Handles all account-related HTTP requests:
 *  - retrieve: fetches accounts, optionally filtered by keywords
 *  - toOwner: elevates a user to an owner role
 *  - toAdmin: elevates a user to an admin role
 *
 */

class AccountController {

    async retrieve(req, res, next) {
        try {
            const accounts = await AccountService.retrieve(req.query.keywords)
            res.json(accounts)
        } catch (err) {
            next(err)
        }
    }

    async toOwner(req, res, next) {
        try {
            const { id, organisation_name } = req.body
            console.log(id, organisation_name)

            await AccountService.elevateToOwner(id, organisation_name)
            res.status(201).json({message : "Privilege elevated successfully"})
        } catch (err) {
            next(err)
        }
    }

    async toAdmin(req, res, next) {
        try {
            await AccountService.elevateToAdmin(req.body.id)
            res.status(201).json({message : "Privilege elevated successfully"})
        } catch (err) {
            next(err)
        }
    }
}

export default new AccountController()