const express = require('express');
const router = express.Router();
// const { intialScreening, problemTest, technicalTest } = require('../controllers/testController')
const { signup, login, getProfile, updateProfile, deleteProfile,getMyRecords } = require('../controllers/candidateController');
// const { getCandidateRecords } = require('../controllers/recordController')
// const { viewCandidateHirings } = require('../controllers/hiringController')
const { authorizeMiddleware } = require('../middlewares/auth');
// const { upload } = require('../middlewares/upload')
// Public Routes
router.post('/signup', signup);
router.post('/login', login);

// Protected Routes
router.get('/profile', authorizeMiddleware("candidate"), getProfile);
router.patch('/profile', authorizeMiddleware("candidate"), updateProfile);
router.delete('/profile', authorizeMiddleware("candidate"), deleteProfile);
router.get('/records', authorizeMiddleware("candidate"), getMyRecords);

// // Get all records of the candidate
// router.get('/records', authorizeMiddleware("candidate"), getCandidateRecords);

// // GET all hirings for candidates
// router.get('/hirings', authorizeMiddleware("candidate"), viewCandidateHirings)

// router.post('/screening/:hiringId', authorizeMiddleware("candidate"), upload.single('file'), intialScreening)
// router.patch('/test/technical/:roundId', authorizeMiddleware("candidate"), technicalTest)
// router.patch('/test/problem/:roundId', authorizeMiddleware("candidate"), problemTest)

module.exports = router;