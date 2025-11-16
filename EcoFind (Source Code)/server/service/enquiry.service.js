/*
 * EnquiryService handles the business logic for user enquiries, 
 * including submission and retrieval.
 * 
 * Interacts with the `enquiryDAO` to create and fetch
 * enquiry records in the database.
*/

import enquiryDAO from '../dao/enquiry.dao.js'

/*
 Service for handling user enquiries including:
- Submitting enquiries via a form
 - Retrieving a user's past enquiries
 */
class EnquiryService {
  // Upload new enquiry entry after validating fields
  async upload({ id, category, subject, message}){
    if ( !category || !subject || !message){
      throw new Error('Fields are not filled')
    }
 
    if (message.length < 10 ){
      throw new Error('Message cannot be less than 10 characters')
    }

    const return_id = await enquiryDAO.create( id, category, subject, message, 'Pending')
    return return_id
  }

  // retrieve all enquiries submitted by a user
  async retrieve(user_id) {
      return await enquiryDAO.retrieve(user_id)
    }
}

export default new EnquiryService()
