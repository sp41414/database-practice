const db = require("../db/queries")

exports.availableUsersGet = async (req, res) => {
	const usernames = await db.getAllUsernames()
	console.log("Usernames: ", usernames);
	res.send("Usernames: " + usernames.map(user => user.username).join(", "))
}

exports.createNewUserGet = async (req, res) => {
	res.render("form")
}

exports.createNewUserPost = async (req, res) => {
	const { username } = req.body;
	await db.insertUsername(username);
	res.redirect("/")
}
