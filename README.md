# COSC3060-2024-FINAL-PROJECT-TEAM-GENIUS-GROUP 2-TICKET SERVICE 

Website Demo: http://localhost:3000/

Youtube Presentation: 

Github Repo: https://github.com/RMIT-Vietnam-Teaching/COSC3060-2024-FINAL-PROJECT-TEAM-GENIUS/

Project Start: 2024/08/05 <br>
Project End: 2024/09/18

## Team Members:

| Student Name  | Student Number |
| :----------------   | :------: |
| Lai Thanh Trung     | s4111154 |
| Chang Fang Cih      | s4073761 |
| Nguyen Ky Anh       | s4103353 |
| Tran Viet Anh       | s4071165 |
| Nguyen Huong Binh   | s4074245 |

## Folder Structure
The folder structure of this project is as follows: 

## About:
This is the Final Project for COSC3060 Web Programming Studio <br>

-Campus: RMIT Saigon South (SG) <br>
-Lecturer: Tuan Tran

## Test Account:

| Email    | Password | Role     |
|----------|----------|----------|
|          | password | customer |
| admin@example.com         | password | admin    |

## MongoDB
MongoDB Atlas connection URL: set `MONGODB_URI` in `GeniusTicket/.env` (see `.env.example`)

## How To Start:

To clone and run this project, you'll need [Git](https://github.com/RMIT-Vietnam-Teaching/COSC3060-2024-FINAL-PROJECT-TEAM-GENIUS.git) and [Node.js](https://nodejs.org/en/download/) (which comes with [npm](https://npmjs.com) installed on your computer.)

- From your CLI, Terminal or SHELL:

```bash
# Clone this repository
$ git clone https://github.com/RMIT-Vietnam-Teaching/COSC3060-2024-FINAL-PROJECT-TEAM-GENIUS.git

# Go into the repository
$ cd GeniusTicket

$ npm init -t

# Install packages
$ npm I

# Ensure update to the newest version
$ npm update

# Ensure rebuilding the right version
$ npm rebuild 

# Sometimes Bcrypt encounters errors

# Uninstall Bcrypt first
$ npm uninstall bcrypt

# Install Bcrypt one more time
$ npm i bcrypt

# Start project
$ node index.js

...
```

## License

This software is licensed under the MIT License ©


## Configuration
Secrets are not stored in this repository. Copy `GeniusTicket/.env.example` to `GeniusTicket/.env` and fill in your own values.
The YouTube API key in `GeniusTicket/views/users/home.ejs` is a placeholder (`YOUR_YOUTUBE_API_KEY`).
