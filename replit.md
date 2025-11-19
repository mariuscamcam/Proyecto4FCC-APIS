# Exercise Tracker - FreeCodeCamp Project

## Overview
This is a REST API project from FreeCodeCamp's curriculum - an Exercise Tracker application. The project provides endpoints to create users, add exercises, and retrieve exercise logs.

## Project Structure
- **index.js**: Main Express server file
- **views/**: Contains HTML templates
  - index.html: Frontend interface with forms for creating users and adding exercises
- **public/**: Static assets (CSS)
- **package.json**: Node.js dependencies and scripts

## Technology Stack
- Node.js with Express
- CORS enabled for cross-origin requests
- dotenv for environment configuration

## Configuration
- **Port**: 5000 (configured for Replit environment)
- **Host**: 0.0.0.0 (required for Replit proxy)
- **Workflow**: "Start application" runs `npm start`

## API Endpoints (to be implemented)
- POST /api/users - Create a new user
- POST /api/users/:_id/exercises - Add exercises for a user
- GET /api/users/:_id/logs - Get user's exercise log with optional filters (from, to, limit)

## Recent Changes (November 19, 2025)
- Configured server to run on port 5000 and bind to 0.0.0.0 for Replit environment
- Installed npm dependencies (express, cors, dotenv)
- Set up workflow for running the application
- Configured deployment settings (autoscale)
- Application successfully running and accessible

## Development
Run `npm start` to start the server. The application will be available on port 5000.

## Deployment
Configured for autoscale deployment using `npm start` command.
