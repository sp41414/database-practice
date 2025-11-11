const db = require("../db/queries");

exports.availableSearchUsersGet = async (req, res) => {
  if (req.query.search) {
    const username = req.query.search;
    const result = await db.searchUsername(username);
    res.render("home", { usernames: result });
    return;
  }
  const usernames = await db.getAllUsernames();
  res.render("home", { usernames: usernames });
};

exports.createNewUserGet = async (req, res) => {
  res.render("form");
};

exports.createNewUserPost = async (req, res) => {
  const { username } = req.body;
  await db.insertUsername(username);
  res.redirect("/");
};

exports.deleteUsersGet = async (req, res) => {
  await db.deleteUsers();
  res.redirect("/");
};
