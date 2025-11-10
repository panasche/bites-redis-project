import express, {type Request} from "express"
import { nanoid } from "nanoid"
import { checkRestaurantExists } from "../middleware/checkRestaurantId.middleware.js"
import { validate } from "../middleware/validator.middleware.js"
import { Restaurant, restaurantSchema } from "../schemas/restaurant.schema.js"
import { initializeRedisClient } from "../utils/client.js"
import { restaurantKeyById } from "../utils/keys.js"
import { successResponse } from "../utils/responses.js"
const router = express.Router()

router.post("/", validate(restaurantSchema), async (req, res, next) => {
    const data = req.body as Restaurant
    try {
        const client = await initializeRedisClient()
        const id = nanoid()
        const restaurantKey = restaurantKeyById(id)
        const hashData = { id, name: data.name, location: data.location}
        const addResult = await client.hSet(restaurantKey, hashData)
        console.log(`Added ${addResult} fields`)
        return successResponse(res, hashData, "Added new restaurant")
    } catch(err) {
        next(err)
    }
})

router.get("/:restaurantId", checkRestaurantExists, async (req: Request<{restaurantId: string}>, res, next) => {
    const { restaurantId } = req.params
    try {
        const client = await initializeRedisClient()
        const restaurantKey = restaurantKeyById(restaurantId)
        const [viewCount, restaurant] = await Promise.all([
            client.hIncrBy(restaurantKey, "viewCount", 1), 
            client.hGetAll(restaurantKey)
        ])
        return successResponse(res, restaurant)
    } catch(err) {
        next(err)
    }
})

export default router