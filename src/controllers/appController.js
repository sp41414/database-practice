const db = require("../db/queries")

exports.availableSearchUsersGet = async (req, res) => {
	if (req.query.search) {
		const username = req.query.search;
		res.send(await db.searchUsername(username))
		return;
	}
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

exports.deleteUsersGet = async (req, res) => {
	await db.deleteUsers();
	res.redirect("/")
}
