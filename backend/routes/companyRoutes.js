const express = require('express')
const { authorizeMiddleware } = require('../middlewares/auth')
const { login, signup, updateCompany, deleteCompany, fetchDetail } = require('../controllers/companyController')
const { createNewHiring, viewCompanyHirings, getHiringDetails, deleteHiring } = require('../controllers/hiringController')
const router = express.Router()

// login and signup no middleware needed
router.post("/login", login)
router.post("/signup", signup)

// profile updates api- company
router.patch("/profile", authorizeMiddleware("company"), updateCompany)
router.delete("/profile", authorizeMiddleware("company"), deleteCompany)
router.get("/profile", authorizeMiddleware("company"), fetchDetail)

// hiring routes api- company/hiring
router.post("/hirings", authorizeMiddleware("company"), createNewHiring)
router.get("/hirings", authorizeMiddleware("company"), viewCompanyHirings)
router.get("/hiring/:hiringId", authorizeMiddleware("company"), getHiringDetails)
router.delete("/hirings/:hiringId", authorizeMiddleware("company"), deleteHiring)


module.exports = router