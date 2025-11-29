# Data Storage Architecture - Samvidhan Gyan

## 🗂️ Where Is Data Stored?

Data is stored in **THREE different locations** depending on the type of data:

---

## 1️⃣ **MongoDB (Server Database)** 🗄️

### **Location**: `localhost:27017/samvidhan-gyan`

This is the **persistent database** - data stays here permanently until deleted.

### **What's stored in MongoDB?**

#### **A. Users Collection**
```
Database: samvidhan-gyan
Collection: users
Documents stored:
```

| Field | Type | Example | Purpose |
|-------|------|---------|---------|
| `_id` | ObjectId | 507f1f77bcf86cd799439011 | Unique user ID |
| `name` | String | Raj Kumar | User's full name |
| `email` | String | raj@example.com | Login email |
| `password` | String | $2b$10$encrypted... | Hashed password |
| `userPath` | String | teenager/youth/senior | Age group |
| `completedTopics` | Array | ["topic_1", "topic_3"] | Topics finished |
| `quizScores` | Array | [{topicId, score, date}] | Quiz results |
| `createdAt` | Date | 2025-11-20T08:15:00Z | Account creation |
| `updatedAt` | Date | 2025-11-29T15:45:00Z | Last update |

**Example User Document:**
```json
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "name": "Priya Singh",
  "email": "priya@example.com",
  "password": "$2b$10$N9qo8uLOickgx2ZMRZoSye...",
  "userPath": "youth",
  "completedTopics": ["topic_1", "topic_3"],
  "quizScores": [
    { "topicId": "topic_1", "score": 85, "date": "2025-11-25" },
    { "topicId": "topic_3", "score": 78, "date": "2025-11-27" }
  ],
  "createdAt": "2025-11-20T08:15:00Z",
  "updatedAt": "2025-11-29T15:45:00Z"
}
```

---

#### **B. Topics Collection**
```
Database: samvidhan-gyan
Collection: topics
Documents stored: Constitutional topics
```

| Field | Type | Example | Purpose |
|-------|------|---------|---------|
| `_id` | ObjectId | 507f1f77bcf86cd799439022 | Unique topic ID |
| `id` | String | topic_1 | Topic identifier |
| `title` | String | Fundamental Rights | Topic name |
| `description` | String | Learn about your rights... | Short summary |
| `content` | String | Article 12-35 of Constitution... | Full content |
| `category` | String | constitutional_rights | Topic category |
| `userPaths` | Array | ["teenager", "youth"] | Who can access |
| `difficulty` | String | medium | Complexity level |
| `icon` | String | ⚖️ | Emoji icon |

**Example Topic Document:**
```json
{
  "_id": ObjectId("507f1f77bcf86cd799439022"),
  "id": "topic_1",
  "title": "Fundamental Rights",
  "description": "Learn about your basic rights as a citizen",
  "content": "Articles 12-35 of the Indian Constitution define the fundamental rights...",
  "category": "constitutional_rights",
  "userPaths": ["teenager", "youth", "senior_citizen"],
  "difficulty": "medium",
  "icon": "⚖️"
}
```

---

#### **C. Quizzes Collection**
```
Database: samvidhan-gyan
Collection: quizzes
Documents stored: Quiz questions and answers
```

| Field | Type | Example | Purpose |
|-------|------|---------|---------|
| `_id` | ObjectId | 507f1f77bcf86cd799439033 | Unique quiz ID |
| `topicId` | String | topic_1 | Links to topic |
| `title` | String | Fundamental Rights Quiz | Quiz name |
| `questions` | Array | [...] | Question objects |
| `difficulty` | String | medium | Quiz difficulty |

**Example Quiz Document:**
```json
{
  "_id": ObjectId("507f1f77bcf86cd799439033"),
  "topicId": "topic_1",
  "title": "Fundamental Rights Quiz",
  "questions": [
    {
      "id": "q1",
      "question": "Which article defines the right to equality?",
      "options": ["Article 12", "Article 14", "Article 19", "Article 21"],
      "correctAnswer": "Article 14",
      "explanation": "Article 14 guarantees equality before law"
    },
    {
      "id": "q2",
      "question": "How many fundamental rights are there?",
      "options": ["4", "5", "6", "7"],
      "correctAnswer": "6",
      "explanation": "Six fundamental rights..."
    }
  ],
  "difficulty": "medium"
}
```

---

### **How to View MongoDB Data?**

#### **Method 1: MongoDB Shell**
```bash
# Open MongoDB shell
mongosh

# Select database
use samvidhan-gyan

# View all users
db.users.find()

# View specific user
db.users.find({ email: "priya@example.com" })

# View all topics
db.topics.find()

# Count documents
db.users.countDocuments()
```

#### **Method 2: MongoDB Compass (GUI Tool)**
1. Download MongoDB Compass
2. Connect to: `mongodb://localhost:27017`
3. Select `samvidhan-gyan` database
4. Browse collections visually
5. Search and filter documents

#### **Method 3: Backend Code**
```javascript
// In authController.js
const user = await User.findOne({ email: "priya@example.com" });
console.log(user); // Prints all user data
```

---

## 2️⃣ **Browser LocalStorage** 💻

### **Location**: User's Browser (Client Side)

This is **temporary storage** - gets cleared when user logs out or clears browser data.

### **What's stored in LocalStorage?**

```javascript
// After successful login, frontend stores:
localStorage.setItem('token', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...');
localStorage.setItem('user', JSON.stringify({
  id: '507f1f77bcf86cd799439011',
  name: 'Priya Singh',
  email: 'priya@example.com',
  userPath: 'youth'
}));
```

### **How to View LocalStorage?**

**In Browser (Chrome/Firefox/Edge):**
1. Open browser → Press `F12` (Developer Tools)
2. Go to → **Application** or **Storage** tab
3. Click → **Local Storage**
4. Select → `http://localhost:5173` or your domain
5. See all stored data

**Example:**
```
Key: token
Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjUwN2YxZjc3YmNmODZjZDc5OTQzOTAxMSIsImlhdCI6MTczMTM2MzAwMH0.abc123xyz...

Key: user
Value: {"id":"507f1f77bcf86cd799439011","name":"Priya Singh","email":"priya@example.com","userPath":"youth"}
```

### **When is LocalStorage Used?**

```javascript
// In UserPathSelection.jsx
useEffect(() => {
  const token = localStorage.getItem('token');
  if (!token) {
    navigate('/', { replace: true }); // Redirect to login
  }
}, [navigate]);
```

### **When is LocalStorage Cleared?**

```javascript
// In logoutHandler.js - When user clicks Logout
localStorage.removeItem('token');
localStorage.removeItem('user');
// User redirected to login page
```

---

## 3️⃣ **JSON Files** 📄

### **Location**: Frontend Project Files

These are **static data files** - data comes from the project folder, not dynamically fetched.

### **JSON Files in Project:**

#### **A. userPaths.json** (`src/data/userPaths.json`)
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
    "features": [
      "Detailed constitutional provisions",
      "Critical thinking questions",
      "Case studies"
    ]
  },
  {
    "id": "senior_citizen",
    "name": "Senior Citizen",
    "icon": "👴",
    "description": "Comprehensive historical context",
    "features": [
      "Deep dive into articles",
      "Historical references",
      "Landmark judgments"
    ]
  }
]
```

**Used in**: `UserPathSelection.jsx` to display age group options

---

#### **B. topics.json** (`src/data/topics.json`)
```json
{
  "teenager": [
    {
      "id": "topic_1",
      "title": "Fundamental Rights",
      "description": "Your basic rights as a citizen",
      "icon": "⚖️",
      "content": "..."
    }
  ],
  "youth": [
    {
      "id": "topic_1",
      "title": "Fundamental Rights - Advanced",
      "description": "Detailed understanding of rights",
      "icon": "⚖️",
      "content": "..."
    }
  ]
}
```

**Used in**: `UserPathSection.jsx` to display topics

---

#### **C. topicDetails.json** (`src/data/topicDetails.json`)
Contains detailed content for each topic with explanations and examples.

---

#### **D. facts.json** (`src/data/facts.json`)
```json
[
  {
    "id": "fact_1",
    "title": "The Longest Constitution",
    "description": "The Indian Constitution is the longest written constitution in the world",
    "category": "basic"
  },
  {
    "id": "fact_2",
    "title": "Handwritten Original",
    "description": "The original constitution was handwritten by Prem Nath Pandit",
    "category": "historical"
  }
]
```

**Used in**: `DidYouKnow.jsx` component for fun facts carousel

---

#### **E. members.json** (`src/data/members.json`)
```json
[
  {
    "id": 1,
    "name": "Dr. B.R. Ambedkar",
    "role": "Chairman, Drafting Committee",
    "image": "path/to/image.jpg"
  },
  {
    "id": 2,
    "name": "Jawaharlal Nehru",
    "role": "First Prime Minister",
    "image": "path/to/image.jpg"
  }
]
```

**Used in**: `UserPathSection.jsx` to display constitutional leaders

---

## 📊 Data Storage Comparison

| Aspect | MongoDB | LocalStorage | JSON Files |
|--------|---------|--------------|-----------|
| **Purpose** | Persistent database | Temporary session | Static content |
| **Location** | Server (localhost:27017) | Browser | Frontend folder |
| **Data Type** | Dynamic user data | Auth tokens | Fixed content |
| **Persistence** | Permanent (until deleted) | Session only | Always available |
| **Access** | Backend API | Frontend JavaScript | Direct import |
| **Update** | Real-time | Manual clear | Manual edit |
| **Examples** | Users, quiz scores | Token, user info | Topics, facts |

---

## 🔄 Data Flow Diagram

```
USER INTERACTION
        ↓
┌──────────────────────────────────────────────┐
│ Frontend (React)                             │
│ ┌─────────────────────────────────────────┐  │
│ │ Page Component (LoginPage, Dashboard)   │  │
│ └─────────────────────────────────────────┘  │
│          ↓              ↓              ↓      │
│  ┌──────────────┐  ┌────────────┐  ┌──────┐ │
│  │ LocalStorage │  │ JSON Files │  │ API  │ │
│  │              │  │            │  │Calls │ │
│  │ • Token      │  │ • Topics   │  │      │ │
│  │ • User Info  │  │ • Facts    │  │      │ │
│  └──────────────┘  └────────────┘  └──────┘ │
└──────────────────────────────────────────────┘
        ↑                       ↓
        │                      ↓
    ┌───────────────────────────────────────────────┐
    │ Backend (Express.js)                          │
    │ ┌─────────────────────────────────────────┐   │
    │ │ Controllers & Routes                    │   │
    │ │ (authController, topicController)       │   │
    │ └─────────────────────────────────────────┘   │
    └──────────────────┬──────────────────────────┘
                       ↓
        ┌──────────────────────────┐
        │ MongoDB Database         │
        │ localhost:27017          │
        │ ┌────────────────────┐   │
        │ │ Users Collection   │   │
        │ │ Topics Collection  │   │
        │ │ Quizzes Collection │   │
        │ └────────────────────┘   │
        └──────────────────────────┘
```

---

## 💾 Step-by-Step: User Registration Data Flow

### **Step 1: User Fills Signup Form**
```
Frontend: LoginPage.jsx
name: "Priya Singh"
email: "priya@example.com"
password: "password123"
userPath: "youth"
```

### **Step 2: Data Sent to Backend**
```javascript
// LoginPage.jsx
fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  body: JSON.stringify({
    name: "Priya Singh",
    email: "priya@example.com",
    password: "password123",
    userPath: "youth"
  })
})
```

### **Step 3: Backend Processes Data**
```javascript
// authController.js
const user = await User.create({
  name: "Priya Singh",
  email: "priya@example.com",
  password: "password123", // Gets hashed here
  userPath: "youth"
});
```

### **Step 4: Data Stored in MongoDB**
```
Database: samvidhan-gyan
Collection: users
Document:
{
  _id: ObjectId("507f1f77bcf86cd799439011"),
  name: "Priya Singh",
  email: "priya@example.com",
  password: "$2b$10$N9qo8uLOickgx2ZMRZoSye...", (hashed)
  userPath: "youth",
  completedTopics: [],
  quizScores: [],
  createdAt: ISODate("2025-11-29T10:30:00Z")
}
```

### **Step 5: Response Sent to Frontend**
```javascript
// Backend response
{
  success: true,
  token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  user: {
    id: "507f1f77bcf86cd799439011",
    name: "Priya Singh",
    email: "priya@example.com",
    userPath: "youth"
  }
}
```

### **Step 6: Data Stored in Browser LocalStorage**
```javascript
// LoginPage.jsx
localStorage.setItem('token', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...');
localStorage.setItem('user', JSON.stringify({
  id: "507f1f77bcf86cd799439011",
  name: "Priya Singh",
  email: "priya@example.com",
  userPath: "youth"
}));
```

### **Step 7: User Redirected to Dashboard**
```javascript
navigate('/choose-path'); // Uses token from localStorage
```

---

## 🔒 Security Consideration

### **Sensitive Data NOT Stored in LocalStorage**
```javascript
// ❌ NEVER store passwords in LocalStorage
localStorage.setItem('password', 'password123'); // WRONG!

// ✅ CORRECT: Only store token
localStorage.setItem('token', 'jwt_token_here');
```

### **Password Flow**
```
User Input: "password123"
          ↓
Backend: Hash with bcryptjs (password is never sent back)
          ↓
MongoDB: Stores hashed password: "$2b$10$..."
          ↓
Login: Compare entered password with stored hash
          ↓
Match: Generate JWT token → Send to frontend
```

---

## 📈 Example: Quiz Score Stored

### **When User Takes Quiz:**
```javascript
// Frontend sends quiz submission
fetch('http://localhost:5000/api/quiz/submit', {
  method: 'POST',
  body: JSON.stringify({
    topicId: "topic_1",
    score: 85,
    answers: [...] // Quiz answers
  })
})
```

### **Backend Updates MongoDB:**
```javascript
// quizController.js
await User.findByIdAndUpdate(userId, {
  $push: {
    quizScores: {
      topicId: "topic_1",
      score: 85,
      date: new Date()
    }
  },
  $addToSet: {
    completedTopics: "topic_1"
  }
});
```

### **MongoDB Updated:**
```json
{
  "quizScores": [
    {
      "topicId": "topic_1",
      "score": 85,
      "date": "2025-11-29T10:30:00Z"
    }
  ],
  "completedTopics": ["topic_1"]
}
```

### **Dashboard Shows Progress:**
```
From MongoDB: Fetch user document
↓
Display: "Topics Completed: 1"
Display: "Quiz Scores: [85]"
```

---

## 🎯 Summary: Where Data Lives

| Data | Location | Stored In |
|------|----------|-----------|
| **User credentials** | MongoDB | `users` collection |
| **User progress** | MongoDB | `users.completedTopics`, `users.quizScores` |
| **Constitutional topics** | MongoDB | `topics` collection |
| **Quiz questions** | MongoDB | `quizzes` collection |
| **Auth token** | Browser | LocalStorage |
| **Age groups** | Frontend | `userPaths.json` |
| **Topic summaries** | Frontend | `topics.json` |
| **Fun facts** | Frontend | `facts.json` |
| **Leaders info** | Frontend | `members.json` |

