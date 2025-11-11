const { Router } = require('express')
const appController = require('../controllers/appController')
const appRoutes = Router()

appRoutes.get("/", appController.availableSearchUsersGet)
appRoutes.get("/new", appController.createNewUserGet)
appRoutes.post("/new", appController.createNewUserPost)
appRoutes.get("/delete", appController.deleteUsersGet);

module.exports = appRoutes;
