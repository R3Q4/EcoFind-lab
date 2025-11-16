import RecyclablesData from '../data/recyclables.data.js' 
import StatsService from '../service/stats.service.js'
/*
 * - Extract and validate request data (e.g., query parameters)
 * - Delegate business logic to StatsService where applicable
 * - Handle errors via Express's next() or appropriate logging
*/

class HomepageController{
    async retrieve(req, res, next){
        try{
            res.json(RecyclablesData)
        }catch(err){
            console.log("Controller Error: homepage" + err)
            next(err)
        }
    }

    async retrieveStats(req, res, next){
        const statsService = new StatsService()
        try{
            const { datasetId } = req.query
            const data= await statsService.retrieve(datasetId)
            res.json(data)
        }catch(err){
            console.log("Controller Error: map" + err)
            next(err)
        }
    }    
}
export default new HomepageController()
