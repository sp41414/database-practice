#! /usr/bin/env node

const { Client } = require("pg")
const { argv } = require("process")
require('dotenv').config()

const SQL = `
	CREATE TABLE IF NOT EXISTS usernames (id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY, username VARCHAR (255) );
	INSERT INTO usernames (username) VALUES ('Bryan'), ('Odin'), ('Damon');
	SELECT * FROM usernames;
`;

async function main() {
	const client = new Client({ connectionString: process.env.DBURL || argv[2] })
	await client.connect();
	try {
		await client.query(SQL);
	} catch (err) {
		console.error(err);
	} finally {
		await client.end()
	}
	console.log("done")
}

main();
