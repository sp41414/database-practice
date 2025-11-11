# Database (Postgresql)

## Features:

1. Add users with forms
2. Delete all users
3. Search users (fuzzy)

## Steps:

1. Install postgresql
2. Run `psql` and `CREATE DATABASE your_database;` (; is important)
3. Rename `.env.template` to `.env`
4. Fill in the fields for the `DBURL`
5. Run `npm i`
6. Run `npm run db` (THERE ARE SOME DEFAULT USERNAMES, you can go to `/src/db/populatedb.js` and remove them)
7. Run `npm run dev`
8. Go to https://localhost:3000
