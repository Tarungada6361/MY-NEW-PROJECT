# File-by-File Data Storage Guide

## 📁 Complete File Structure with Data Storage

```
sdpfinalsatya/
├── 🗄️ BACKEND (Express.js Server)
│   └── backend/
│       ├── server.js (Main server file - starts MongoDB connection)
│       ├── .env (Stores database connection details)
│       ├── package.json (Dependencies)
│       │
│       ├── config/
│       │   └── database.js ⭐ (Connects to MongoDB)
│       │
│       ├── models/ ⭐⭐⭐ (MONGODB DATA STRUCTURE)
│       │   ├── User.js (User schema - stores user data)
│       │   ├── Topic.js (Topic schema - stores topics)
│       │   └── Quiz.js (Quiz schema - stores quizzes)
│       │
│       ├── controllers/ (Handles data operations)
│       │   ├── authController.js (Login/Signup - saves to Users)
│       │   ├── topicController.js (Fetch topics from Topics)
│       │   └── quizController.js (Quiz logic - updates Users)
│       │
│       ├── routes/
│       │   ├── auth.js (Authentication endpoints)
│       │   ├── topics.js (Topic endpoints)
│       │   └── quiz.js (Quiz endpoints)
│       │
│       └── middleware/
│           └── auth.js (JWT verification)
│
├── 💻 FRONTEND (React App)
│   ├── src/
│   │   ├── App.jsx (Main routing)
│   │   ├── main.jsx (Entry point)
│   │   │
│   │   ├── pages/ (Page components)
│   │   │   ├── LoginPage.jsx ⭐ (Uses LocalStorage)
│   │   │   ├── UserPathSelection.jsx (Checks LocalStorage token)
│   │   │   ├── UserPathSection.jsx (Displays MongoDB topics)
│   │   │   ├── Dashboard.jsx (Shows progress from MongoDB)
│   │   │   └── LandingPage.jsx
│   │   │
│   │   ├── components/
│   │   │   ├── AIQuiz.jsx (Quiz from MongoDB)
│   │   │   ├── ChatSahayak.jsx (Chat AI)
│   │   │   ├── DidYouKnow.jsx (Uses facts.json)
│   │   │   └── TopicDetail.jsx
│   │   │
│   │   ├── config/
│   │   │   └── apiConfig.js (API base URL configuration)
│   │   │
│   │   ├── utils/
│   │   │   └── logoutHandler.js ⭐ (Clears LocalStorage)
│   │   │
│   │   └── data/ ⭐⭐⭐ (STATIC JSON DATA FILES)
│   │       ├── userPaths.json (Age group data)
│   │       ├── topics.json (Topic summaries)
│   │       ├── topicDetails.json (Detailed content)
│   │       ├── facts.json (Fun facts)
│   │       └── members.json (Constitutional leaders)
│   │
│   ├── package.json (Frontend dependencies)
│   ├── vite.config.js (Build configuration)
│   └── index.html (Entry HTML)
│
└── 📄 Documentation Files
    ├── README.md
    ├── PROJECT_OVERVIEW.md
    ├── MONGODB_GUIDE.md
    ├── DATA_STORAGE_GUIDE.md
    └── .env (Environment variables)
```

---

## 🔴 CRITICAL FILES FOR DATA STORAGE

### **1️⃣ MONGODB FILES (Server-Side Data Storage)**

#### **File: `backend/models/User.js`** ⭐⭐⭐
```javascript
// This file DEFINES the structure of user data in MongoDB
// When a user registers, data is saved here

import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';

const userSchema = new mongoose.Schema({
  // These fields are stored in MongoDB
  name: String,
  email: String,
  password: String, // Hashed
  userPath: String, // teenager/youth/senior_citizen
  completedTopics: [String], // Array of topic IDs
  quizScores: [{
    topicId: String,
    score: Number,
    date: Date
  }],
  createdAt: Date,
  updatedAt: Date
});

export default mongoose.model('User', userSchema);
```

**What gets stored:**
- ✅ User registration data
- ✅ Login credentials (hashed password)
- ✅ User's completed topics
- ✅ Quiz scores with dates
- ✅ User's selected age group

**Collection Name in MongoDB:** `users`

---

#### **File: `backend/models/Topic.js`**
```javascript
// This file DEFINES the structure of topics in MongoDB
// Constitutional topics are stored here

const topicSchema = new mongoose.Schema({
  id: String,
  title: String,
  description: String,
  content: String, // Full topic content
  category: String,
  userPaths: [String], // Which age groups can access
  difficulty: String,
  icon: String,
  createdAt: Date
});

export default mongoose.model('Topic', topicSchema);
```

**What gets stored:**
- ✅ All constitutional topics
- ✅ Topic content and descriptions
- ✅ Which age groups can view each topic
- ✅ Difficulty levels

**Collection Name in MongoDB:** `topics`

---

#### **File: `backend/models/Quiz.js`**
```javascript
// This file DEFINES the structure of quizzes in MongoDB

const quizSchema = new mongoose.Schema({
  topicId: String,
  title: String,
  questions: [{
    id: String,
    question: String,
    options: [String],
    correctAnswer: String,
    explanation: String
  }],
  difficulty: String,
  createdAt: Date
});

export default mongoose.model('Quiz', quizSchema);
```

**What gets stored:**
- ✅ Quiz questions
- ✅ Answer options
- ✅ Correct answers
- ✅ Explanations

**Collection Name in MongoDB:** `quizzes`

---

#### **File: `backend/config/database.js`** ⭐
```javascript
// This file CONNECTS the app to MongoDB
// Without this, no data is stored!

import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};
```

**What it does:**
- Connects to MongoDB at: `localhost:27017/samvidhan-gyan`
- Creates connection from backend to database
- Must be called in `server.js` at startup

---

#### **File: `backend/.env`** 🔐
```
MONGODB_URI=mongodb://localhost:27017/samvidhan-gyan
NODE_ENV=development
JWT_SECRET=changeme_secure_key
JWT_EXPIRE=7d
PORT=5000
FRONTEND_URL=http://localhost:5173
```

**What it stores:**
- ✅ MongoDB connection string
- ✅ Database name: `samvidhan-gyan`
- ✅ Security keys
- ✅ Server port
- ✅ JWT expiration time

**⚠️ NEVER commit this file to GitHub (add to .gitignore)**

---

### **2️⃣ BROWSER LOCALSTORAGE (Client-Side Temporary Storage)**

#### **File: `src/pages/LoginPage.jsx`** ⭐
```javascript
// This file STORES data in browser LocalStorage after login

const handleLogin = async (e) => {
  // ... API call to backend
  
  // After successful login:
  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));
  
  // Redirect to next page
  navigate('/choose-path');
};

const handleLogout = () => {
  // After logout:
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  
  navigate('/');
};
```

**What gets stored in LocalStorage:**
- ✅ JWT authentication token
- ✅ User info (name, email, age group)

**Storage location:** Browser → Developer Tools → Application → Local Storage

---

#### **File: `src/utils/logoutHandler.js`** ⭐
```javascript
// This file CLEARS LocalStorage when user logs out

export const handleLogout = (navigate) => {
  // Remove all stored data
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  localStorage.removeItem('selectedPath');
  
  // Redirect to login
  navigate('/', { replace: true });
};
```

**What it does:**
- Clears token from LocalStorage
- Clears user info from LocalStorage
- Sends user back to login page

---

#### **File: `src/pages/UserPathSelection.jsx`**
```javascript
// This file CHECKS LocalStorage for authentication

useEffect(() => {
  const token = localStorage.getItem('token'); // Reads from LocalStorage
  if (!token) {
    navigate('/', { replace: true }); // Not logged in, go to login
  }
}, [navigate]);
```

**What it does:**
- Checks if token exists in LocalStorage
- Prevents access to protected pages
- Redirects to login if no token

---

### **3️⃣ STATIC JSON FILES (Frontend Data)**

#### **File: `src/data/userPaths.json`** ⭐
```json
[
  {
    "id": "teenager",
    "name": "Teenager",
    "icon": "👦",
    "description": "Simple explanations tailored for teenagers",
    "features": [
      "Simplified constitutional concepts",
      "Interactive quizzes",
      "Fun facts and stories"
    ]
  },
  {
    "id": "youth",
    "name": "Youth",
    "icon": "👨",
    "description": "Intermediate level content",
    "features": [...]
  },
  {
    "id": "senior_citizen",
    "name": "Senior Citizen",
    "icon": "👴",
    "description": "Comprehensive historical context",
    "features": [...]
  }
]
```

**Used in:** `UserPathSelection.jsx`
**What it contains:** Age group options for user selection

---

#### **File: `src/data/topics.json`** ⭐
```json
{
  "teenager": [
    {
      "id": "topic_1",
      "title": "Fundamental Rights",
      "description": "Learn about your basic rights as a citizen",
      "icon": "⚖️",
      "content": "..."
    }
  ],
  "youth": [
    {
      "id": "topic_1",
      "title": "Fundamental Rights - Advanced",
      "description": "Detailed understanding of rights",
      "content": "..."
    }
  ],
  "senior_citizen": [...]
}
```

**Used in:** `UserPathSection.jsx`
**What it contains:** Topic list for each age group

---

#### **File: `src/data/topicDetails.json`**
```json
{
  "topic_1": {
    "title": "Fundamental Rights",
    "sections": [
      {
        "heading": "What are Fundamental Rights?",
        "content": "Fundamental rights are basic rights..."
      },
      {
        "heading": "Article 12",
        "content": "Definition of State..."
      }
    ]
  }
}
```

**Used in:** `TopicDetail.jsx`
**What it contains:** Detailed content for each topic

---

#### **File: `src/data/facts.json`** ⭐
```json
[
  {
    "id": "fact_1",
    "title": "The Longest Constitution",
    "description": "The Indian Constitution is the longest written constitution in the world",
    "category": "basic",
    "icon": "📜"
  },
  {
    "id": "fact_2",
    "title": "Handwritten Original",
    "description": "The original constitution was handwritten by Prem Nath Pandit",
    "category": "historical"
  }
]
```

**Used in:** `DidYouKnow.jsx` component
**What it contains:** Fun facts carousel data

---

#### **File: `src/data/members.json`**
```json
[
  {
    "id": 1,
    "name": "Dr. B.R. Ambedkar",
    "role": "Chairman, Drafting Committee",
    "image": "path/to/image.jpg",
    "bio": "..."
  },
  {
    "id": 2,
    "name": "Jawaharlal Nehru",
    "role": "First Prime Minister",
    "image": "path/to/image.jpg"
  }
]
```

**Used in:** `UserPathSection.jsx`
**What it contains:** Constitutional leaders information

---

### **4️⃣ DATA ACCESS FILES (Controller Files)**

#### **File: `backend/controllers/authController.js`** ⭐
```javascript
// This file HANDLES data operations for authentication

export const register = async (req, res) => {
  // Gets data from request
  const { name, email, password, userPath } = req.body;
  
  // SAVES to MongoDB users collection
  const user = await User.create({
    name,
    email,
    password, // Gets hashed automatically
    userPath
  });
  
  // Returns response to frontend
  res.status(201).json({
    success: true,
    token,
    user: { id: user._id, name, email, userPath }
  });
};

export const login = async (req, res) => {
  // Gets email/password from request
  const { email, password } = req.body;
  
  // READS from MongoDB users collection
  const user = await User.findOne({ email }).select('+password');
  
  // Compares password
  const isMatch = await user.matchPassword(password);
  
  // Returns token to frontend
  if (isMatch) {
    const token = generateToken(user._id);
    res.json({ success: true, token, user });
  }
};
```

**Data Flow:**
```
Frontend sends → authController receives → MongoDB stores/reads → Response sent back
```

---

#### **File: `backend/controllers/topicController.js`**
```javascript
// This file READS topics from MongoDB

export const getTopics = async (req, res) => {
  // READS from MongoDB topics collection
  const topics = await Topic.find({ 
    userPaths: { $in: [userPath] } 
  });
  
  res.json({ success: true, topics });
};
```

**Data Flow:**
```
Frontend requests → topicController reads MongoDB → Returns topics
```

---

#### **File: `backend/controllers/quizController.js`**
```javascript
// This file HANDLES quiz data and score updates

export const submitQuiz = async (req, res) => {
  const { topicId, score } = req.body;
  
  // UPDATES MongoDB users collection with quiz score
  await User.findByIdAndUpdate(userId, {
    $push: { quizScores: { topicId, score, date: new Date() } },
    $addToSet: { completedTopics: topicId }
  });
  
  res.json({ success: true, message: 'Quiz submitted' });
};
```

**Data Flow:**
```
Frontend sends quiz → quizController receives → Updates MongoDB → Confirms to frontend
```

---

## 📊 DATA FLOW SUMMARY

```
USER REGISTRATION:
↓
LoginPage.jsx (input) 
  ↓
authController.js (processes)
  ↓
User.js (defines schema)
  ↓
MongoDB users collection (STORES)

USER LOGIN:
↓
LoginPage.jsx (input email/password)
  ↓
authController.js (reads from MongoDB)
  ↓
User.js (queries)
  ↓
MongoDB users collection (READS)
  ↓
LocalStorage (stores token)

QUIZ SUBMISSION:
↓
AIQuiz.jsx (input answers)
  ↓
quizController.js (processes)
  ↓
User.js (updates schema)
  ↓
MongoDB users collection (UPDATES quizScores)
  ↓
Dashboard.jsx (displays from MongoDB)
```

---

## 🔍 WHERE TO FIND WHAT DATA

| Data | File Location | Stored In | Access Method |
|------|---------------|-----------|----------------|
| **User credentials** | `backend/models/User.js` | MongoDB | Login/Register |
| **User progress** | `backend/models/User.js` | MongoDB | Dashboard |
| **Topics** | `backend/models/Topic.js` | MongoDB | API call |
| **Quiz questions** | `backend/models/Quiz.js` | MongoDB | API call |
| **Auth token** | `src/pages/LoginPage.jsx` | LocalStorage | Check on page load |
| **User info** | `src/pages/LoginPage.jsx` | LocalStorage | Profile/Dashboard |
| **Age groups** | `src/data/userPaths.json` | JSON file | Import in JSX |
| **Fun facts** | `src/data/facts.json` | JSON file | Import in JSX |
| **Topic list** | `src/data/topics.json` | JSON file | Import in JSX |
| **Members** | `src/data/members.json` | JSON file | Import in JSX |

---

## 🛠️ HOW TO ACCESS STORED DATA

### **MongoDB Data (Requires Backend)**
```bash
# Open MongoDB shell
mongosh

# Select database
use samvidhan-gyan

# View users
db.users.find()

# View topics
db.topics.find()

# View quizzes
db.quizzes.find()
```

### **LocalStorage Data (Browser)**
```javascript
// In browser console (F12)
localStorage.getItem('token')
localStorage.getItem('user')
```

### **JSON Files (Frontend)**
```javascript
// Already imported in components
import userPathsData from '../data/userPaths.json';
import topicsData from '../data/topics.json';
import factsData from '../data/facts.json';
```

---

## 🔐 SECURITY NOTES

| File | Security Level | Notes |
|------|-----------------|-------|
| `.env` | 🔴 HIGH | Never commit to GitHub |
| `models/User.js` | 🟡 MEDIUM | Password hashing enabled |
| `LocalStorage` | 🟡 MEDIUM | Token stored but can be cleared |
| `JSON files` | 🟢 LOW | Public data, static content |

---

## 📝 COMPLETE FILE CHECKLIST

**MongoDB Related:**
- ✅ `backend/config/database.js` - Connection
- ✅ `backend/models/User.js` - User schema
- ✅ `backend/models/Topic.js` - Topic schema
- ✅ `backend/models/Quiz.js` - Quiz schema
- ✅ `backend/.env` - Connection string

**Frontend Data:**
- ✅ `src/pages/LoginPage.jsx` - LocalStorage operations
- ✅ `src/utils/logoutHandler.js` - Clear LocalStorage
- ✅ `src/data/userPaths.json` - Age groups
- ✅ `src/data/topics.json` - Topics
- ✅ `src/data/facts.json` - Fun facts
- ✅ `src/data/members.json` - Leaders

**Controllers:**
- ✅ `backend/controllers/authController.js` - Auth logic
- ✅ `backend/controllers/topicController.js` - Topic logic
- ✅ `backend/controllers/quizController.js` - Quiz logic

