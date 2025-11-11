const express = require('express')
require('dotenv').config()
const app = express();
const appRouter = require("./routes/appRouter")

app.use("/", appRouter)

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
	console.log(`App listening on port ${PORT}`)
})
