# Experiment 10: Version Control and GitHub Submission

## Student REST API

### Overview
A REST API that manages student records, built with Express and MongoDB (from Experiment 9).

### Features
- Add, list, update and delete students
- Input validation and error handling
- Configuration through environment variables

### Technology stack
Node.js, Express, MongoDB, Mongoose, dotenv, Git and GitHub

### Prerequisites
Node.js (LTS), a running MongoDB server, Git and Postman

### Installation
```
npm install
```

### Environment setup
```
cp .env.example .env
```
Then set these values in `.env`:
```
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/studentDB
```

### Run
```
npm start
```

### API endpoints
| Method | Endpoint | Purpose | Success |
|---|---|---|---|
| GET | / | Check the API is running | 200 |
| POST | /students | Add a student | 201 |
| GET | /students | List all students | 200 |
| PUT | /students/:id | Update a student | 200 |
| DELETE | /students/:id | Delete a student | 200 |

### Testing
Use Postman. Sample body for POST:
```
{"rollNo":"CSE201","name":"Anaya","age":20,"branch":"CSE"}
```

## Result
The Express and MongoDB project was committed with Git and pushed to GitHub with a README and .gitignore, without uploading secrets.