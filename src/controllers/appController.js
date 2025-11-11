exports.availableUsersGet = (req, res) => {
	console.log("usernames will be logged here - wip")
}

exports.createNewUserGet = (req, res) => {
	res.render() // TODO: render HTML form
}

exports.createNewUserPost = (req, res) => {
	console.log("username to be saved: ", req.body.username)
}
