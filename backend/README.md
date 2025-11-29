# Samvidhan Gyan Backend

Node.js/Express.js backend API for Samvidhan Gyan - Indian Constitution Educational App.

## Features

- User authentication (Register/Login with JWT)
- User progress tracking
- Topic management
- Quiz system with scoring
- User path selection (Teenager, Youth, Senior Citizen)

## Prerequisites

- Node.js (v16+)
- MongoDB (local or Atlas)
- npm or yarn

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file by copying `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/samvidhan-gyan
NODE_ENV=development
JWT_SECRET=your_secure_secret_key
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)
- `PUT /api/auth/update-path` - Update user path selection (requires token)

### Topics
- `GET /api/topics` - Get all topics
- `GET /api/topics/:id` - Get topic by ID
- `POST /api/topics/complete` - Mark topic as completed (requires token)
- `GET /api/topics/user/progress` - Get user progress (requires token)

### Quiz
- `GET /api/quiz` - Get all quizzes
- `GET /api/quiz/:id` - Get quiz by ID
- `POST /api/quiz/submit` - Submit quiz answers (requires token)

### Health Check
- `GET /api/health` - Check server status

## Project Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── topicController.js   # Topic management
│   └── quizController.js    # Quiz logic
├── middleware/
│   └── auth.js              # JWT authentication middleware
├── models/
│   ├── User.js              # User schema
│   ├── Topic.js             # Topic schema
│   └── Quiz.js              # Quiz schema
├── routes/
│   ├── auth.js              # Authentication routes
│   ├── topics.js            # Topic routes
│   └── quiz.js              # Quiz routes
├── server.js                # Express server setup
├── package.json             # Dependencies
├── .env.example             # Environment variables example
└── .gitignore               # Git ignore rules
```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/samvidhan-gyan |
| NODE_ENV | Environment | development |
| JWT_SECRET | JWT secret key | your_secret_key |
| JWT_EXPIRE | JWT expiration time | 7d |
| FRONTEND_URL | Frontend URL for CORS | http://localhost:5173 |

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_token_here>
```

## Database Models

### User Schema
- name, email, password
- userPath (teenager, youth, senior_citizen)
- completedTopics (array of topic IDs)
- quizScores (array of quiz results)
- savedFacts (array of fact IDs)

### Topic Schema
- title, description, content
- category, userPaths, difficulty
- relatedFacts

### Quiz Schema
- title, topicId
- questions (with options, correct answer, explanation)
- difficulty

## Contributing

This project is part of an educational initiative. Feel free to contribute by:
1. Reporting bugs
2. Suggesting new features
3. Submitting pull requests

## License

Educational use only
