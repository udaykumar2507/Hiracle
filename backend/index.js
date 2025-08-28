const express = require('express')
const app = express()
const companyRoute = require('./routes/companyRoutes')
const candidateRoute = require('./routes/candidateRoutes')
const dotenv = require('dotenv')
const mongoose = require('mongoose')
const cors = require('cors')
dotenv.config()

app.use(express.json())
app.use(cors())
app.use('/api/company', companyRoute)
app.use('/api/candidate', candidateRoute)

async function connectDb() {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log("DB connected")
}

app.listen(process.env.PORT, async () => {
    console.log("Server started at", process.env.PORT)
    await connectDb();
})
