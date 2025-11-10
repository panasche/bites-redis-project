import express from "express"
import { validate } from "../middleware/validator.middleware.js"
import { Restaurant, restaurantSchema } from "../schemas/restaurant.schema.js"
import { initializeRedisClient } from "../utils/client.js"
const router = express.Router()

router.post("/", validate(restaurantSchema), async (req, res) => {
    const data = req.body as Restaurant
    const client = await initializeRedisClient()
})

export default router