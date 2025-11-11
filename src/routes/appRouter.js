const { Router } = require('express')
const appController = require('../controllers/appController')
const appRoutes = Router()

appRoutes.get("/", appController.availableUsersGet)
appRoutes.get("/new", appController.createNewUserGet)
appRoutes.post("/new", appController.createNewUserPost)

module.exports = appRoutes;
