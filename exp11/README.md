# Experiment 11: Dockerizing a Node.js and MongoDB Application

## Aim
To write a Dockerfile for a Node.js API, build an image and run the container connected to MongoDB.

## Steps to run
MongoDB and Docker Desktop must be running.
```
docker build -t fsd-student-api .
docker run -d --name student-api -p 3000:3000 -e PORT=3000 -e MONGODB_URI=mongodb://host.docker.internal:27017/studentDB fsd-student-api
docker ps
docker logs student-api
```
Open http://localhost:3000/. Afterwards:
```
docker stop student-api
docker rm student-api
```

## Result
The Node.js API was built into a Docker image and run as a container that connected to MongoDB.