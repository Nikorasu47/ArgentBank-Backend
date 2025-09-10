const express = require('express')
const router = express.Router()
const userController = require('../controllers/userController')
const tokenValidation = require('../middleware/tokenValidation')

router.post('/signup', userController.createUser)

router.post('/login', userController.loginUser)

router.get(
  '/Profile',
  tokenValidation.validateToken,
  userController.getUserProfile
)

router.put(
  '/Profile',
  tokenValidation.validateToken,
  userController.updateUserProfile
)

module.exports = router
