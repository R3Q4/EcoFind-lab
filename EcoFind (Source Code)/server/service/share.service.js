import pool from '../config/database.js'

import shareDAO from '../dao/share.dao.js'

/*
 -Service layer for managing shared posts, likes, and comments
 -Acts as an abstraction over the underlying DAO and database logic
 */

class ShareService {
    // Creates a new post
    async upload(user_id, title, tag, img){
        await shareDAO.create( user_id, title, tag, img)
    }

    // Retrieves all post by a specific user
    async retrieveShares(user_id) {
        const query = `SELECT * FROM shares WHERE user_id = ?`
        const [rows] = await pool.execute(query, [user_id])
        return rows
    }

    // Retrieve all posts in the system and sort by newest
    async retrieve(){

        const posts = await shareDAO.retrieve()
        return posts.sort((a, b) => new Date( b.created_at) - new Date( a.created_at))
    }

    // Add a like to a post by a user
    async like(user_id, post_id){
        await shareDAO.like(user_id, post_id)
    }

    // Unlike a post for a user
    async unlike(user_id, post_id){
        await shareDAO.unlike(user_id, post_id)
    }

    //Find the number of likes
    async likeCount(post_id){
        return await shareDAO.likeCount(post_id)
    }

    // Determines if a user likes a post
    async isLiked(user_id, post_id) {
        return await shareDAO.isLiked(user_id, post_id)
    }

    // Comments a post
    async addComment(user_id, post_id, message){
        await shareDAO.addComment(user_id, post_id, message)
        
    }

    // Retrieve Comments for a particular post
    async retrieveComment(post_id){
        const comments = await shareDAO.retrieveComment(post_id)
        return comments
        
    }

    // Allows user to delete post
    async deletePost(post_id){
        await shareDAO.deletePost(post_id)
    }
}
export default new ShareService()