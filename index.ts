import express from "express"
import restaurantsRouter from "./routes/restaurant.routes.js"
import cuisinesRouter from "./routes/cuisine.routes.js"
import { errorHandler } from "./middleware/error.middleware.js"

const PORT = process.env.PORT || 3000
const app = express()
app.use(express.json())

app.use("/restaurants", restaurantsRouter)
app.use("/cuisines", cuisinesRouter)

app.use(errorHandler)

app
	.listen(PORT, () => {
			console.log(`Application running on PORT: ${PORT}`)
	}).on("error", (err) => {
			throw new Error(err.message)
	})
