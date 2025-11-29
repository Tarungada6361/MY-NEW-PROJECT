# MongoDB Guide for Samvidhan Gyan Project

## 📊 What is MongoDB?

**MongoDB** is a NoSQL (non-relational) database that stores data in a flexible JSON-like format called **BSON** (Binary JSON). Unlike traditional SQL databases with rigid tables, MongoDB stores documents in collections.

### **Key Differences: SQL vs MongoDB**

| Aspect | SQL (MySQL, PostgreSQL) | MongoDB |
|--------|-------------------------|---------|
| Data Format | Tables with rows/columns | JSON-like documents |
| Flexibility | Fixed schema | Flexible schema |
| Scalability | Vertical (more powerful servers) | Horizontal (add more servers) |
| Query Language | SQL | MongoDB Query Language |
| Best For | Structured data | Flexible, document-based data |

---

## 🗄️ MongoDB in Samvidhan Gyan

### **Database Name**
```
samvidhan-gyan
```

### **Collections (Like Tables)**

MongoDB stores data in **3 main collections**:

#### **1. Users Collection**
Stores user account information and progress

```javascript
{
  _id: ObjectId("507f1f77bcf86cd799439011"),
  name: "Raj Kumar",
  email: "raj@example.com",
  password: "$2b$10$encrypted_password_hash",
  userPath: "teenager",
  completedTopics: ["topic_1", "topic_2"],
  quizScores: [
    {
      topicId: "topic_1",
      score: 85,
      date: ISODate("2025-11-29T10:30:00Z")
    }
  ],
  savedFacts: ["fact_1", "fact_3"],
  createdAt: ISODate("2025-11-20T08:15:00Z"),
  updatedAt: ISODate("2025-11-29T15:45:00Z")
}
```

**Fields Explained:**
- `_id`: Unique identifier (auto-generated)
- `name`: User's full name
- `email`: User's email (unique, indexed)
- `password`: Encrypted password (never stored as plain text)
- `userPath`: Age group (teenager/youth/senior_citizen)
- `completedTopics`: Array of topic IDs user finished
- `quizScores`: Array tracking quiz performance
- `savedFacts`: User's favorite facts
- `createdAt`: Account creation timestamp
- `updatedAt`: Last update timestamp

---

#### **2. Topics Collection**
Stores all constitutional topics and content

```javascript
{
  _id: ObjectId("507f1f77bcf86cd799439022"),
  id: "topic_1",
  title: "Fundamental Rights",
  description: "Learn about your basic rights as a citizen",
  content: "Article 12-35 of the Indian Constitution...",
  category: "constitutional_rights",
  userPaths: ["teenager", "youth", "senior_citizen"],
  difficulty: "medium",
  icon: "⚖️",
  createdAt: ISODate("2025-11-20T08:15:00Z")
}
```

**Fields Explained:**
- `id`: Unique topic identifier
- `title`: Topic name
- `description`: Short overview
- `content`: Full topic content/explanation
- `category`: Topic classification
- `userPaths`: Which age groups can access
- `difficulty`: easy/medium/hard
- `icon`: Emoji icon for UI display

---

#### **3. Quizzes Collection**
Stores quiz questions and answers

```javascript
{
  _id: ObjectId("507f1f77bcf86cd799439033"),
  topicId: "topic_1",
  title: "Fundamental Rights Quiz",
  questions: [
    {
      id: "q1",
      question: "Which article defines the right to equality?",
      options: [
        "Article 12",
        "Article 14",
        "Article 19",
        "Article 21"
      ],
      correctAnswer: "Article 14",
      explanation: "Article 14 guarantees equality before law and equal protection"
    },
    {
      id: "q2",
      question: "How many fundamental rights are there?",
      options: ["4", "5", "6", "7"],
      correctAnswer: "6",
      explanation: "Six fundamental rights: Equality, Freedom, Exploitation, Religion, Constitutional Remedies, Cultural"
    }
  ],
  difficulty: "medium",
  createdAt: ISODate("2025-11-20T08:15:00Z")
}
```

**Fields Explained:**
- `topicId`: Links to specific topic
- `title`: Quiz title
- `questions`: Array of question objects
- Each question has: id, question text, 4 options, correct answer, explanation

---

## 🔌 How Backend Connects to MongoDB

### **Connection String in `.env`**
```
MONGODB_URI=mongodb://localhost:27017/samvidhan-gyan
```

**Breaking it down:**
- `mongodb://` - MongoDB protocol
- `localhost` - Server location (your computer)
- `27017` - Default MongoDB port
- `samvidhan-gyan` - Database name

### **Backend Connection Code** (`backend/config/database.js`)
```javascript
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

**What happens:**
1. Uses Mongoose (ODM - Object Document Mapper)
2. Connects to MongoDB at startup
3. Logs "MongoDB Connected: localhost" if successful
4. Exits app if connection fails

---

## 📝 Mongoose Models

### **User Model** (`backend/models/User.js`)
```javascript
import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true, select: false },
  userPath: { type: String, enum: ['teenager', 'youth', 'senior_citizen'], default: 'teenager' },
  completedTopics: [String],
  quizScores: [{
    topicId: String,
    score: Number,
    date: { type: Date, default: Date.now }
  }],
  createdAt: { type: Date, default: Date.now }
});

// Auto-hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcryptjs.hash(this.password, 10);
  next();
});

// Method to compare passwords
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcryptjs.compare(enteredPassword, this.password);
};

export default mongoose.model('User', userSchema);
```

**Key Features:**
- `required: true` - Field must be provided
- `unique: true` - Email can't be duplicated
- `select: false` - Password not returned by default (security)
- `pre('save')` - Hook that runs before saving (hashes password)
- `matchPassword()` - Method to verify password

---

## 🔄 CRUD Operations (Create, Read, Update, Delete)

### **CREATE - Adding a new user**
```javascript
// In authController.js - Register
const user = await User.create({
  name: "John Doe",
  email: "john@example.com",
  password: "password123",
  userPath: "teenager"
});
```

**What happens:**
1. Data validated by schema
2. Password automatically hashed
3. Document inserted into Users collection
4. Returns saved user object with _id

### **READ - Getting users**
```javascript
// Find one user by email
const user = await User.findOne({ email: "john@example.com" }).select('+password');

// Find all users
const allUsers = await User.find();

// Find by ID
const user = await User.findById(userId);
```

### **UPDATE - Modifying data**
```javascript
// Update user's completed topics
await User.findByIdAndUpdate(
  userId,
  { $push: { completedTopics: "topic_1" } },
  { new: true }
);

// Add quiz score
await User.findByIdAndUpdate(
  userId,
  { $push: { quizScores: { topicId: "topic_1", score: 85 } } }
);
```

### **DELETE - Removing data**
```javascript
// Delete a user
await User.findByIdAndDelete(userId);

// Delete all completed topics
await User.findByIdAndUpdate(userId, { completedTopics: [] });
```

---

## 📚 Database Queries Used in Project

### **Authentication Flow**

**Login Query:**
```javascript
const user = await User.findOne({ email: email }).select('+password');
if (!user) return "Invalid credentials";
const isMatch = await user.matchPassword(password);
```

**How it works:**
1. Search Users collection for email
2. Include password field (normally hidden)
3. Compare entered password with stored hash
4. Return success/error

### **Topic Queries**

**Get topics for a user path:**
```javascript
const topics = await Topic.find({ 
  userPaths: { $in: [userPath] } 
});
```

**Get single topic:**
```javascript
const topic = await Topic.findById(topicId);
```

### **Progress Tracking**

**Update completed topics:**
```javascript
await User.findByIdAndUpdate(
  userId,
  { $addToSet: { completedTopics: topicId } }
);
```

**Save quiz score:**
```javascript
await User.findByIdAndUpdate(
  userId,
  { $push: { quizScores: { topicId, score, date: new Date() } } }
);
```

---

## 🗂️ MongoDB Data Types

| Type | Example | Usage |
|------|---------|-------|
| String | "John Doe" | Names, emails, text |
| Number | 85, 25.5 | Scores, ages, counts |
| Boolean | true/false | Status flags |
| Date | ISODate("2025-11-29") | Timestamps |
| Array | ["topic_1", "topic_2"] | Multiple values |
| Object | { name: "John", age: 25 } | Nested data |
| ObjectId | ObjectId("507f1f77...") | Unique ID |
| Null | null | Missing/empty value |

---

## 📊 Sample Data Structure

### **A Complete User Document:**
```javascript
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "name": "Priya Singh",
  "email": "priya@example.com",
  "password": "$2b$10$N9qo8uLOickgx2ZMRZoSye.IVxaA9W...",
  "userPath": "youth",
  "completedTopics": ["topic_1", "topic_3", "topic_5"],
  "quizScores": [
    {
      "topicId": "topic_1",
      "score": 90,
      "date": ISODate("2025-11-25T10:30:00Z")
    },
    {
      "topicId": "topic_3",
      "score": 78,
      "date": ISODate("2025-11-27T14:15:00Z")
    }
  ],
  "savedFacts": ["fact_2", "fact_5", "fact_8"],
  "createdAt": ISODate("2025-11-20T08:15:00Z"),
  "updatedAt": ISODate("2025-11-29T15:45:00Z")
}
```

---

## 🚀 MongoDB in Production

### **Local Development**
```
Connection: mongodb://localhost:27017/samvidhan-gyan
Best for: Testing and learning
```

### **Cloud Deployment (MongoDB Atlas)**
```
Connection: mongodb+srv://username:password@cluster.mongodb.net/samvidhan-gyan
Best for: Production applications
Features: Auto-scaling, backups, 99.99% uptime
```

**How to migrate:**
1. Create MongoDB Atlas account
2. Create cluster (free tier available)
3. Get connection string
4. Update `.env` file with new URI
5. Restart backend

---

## 🔍 Useful MongoDB Commands

### **Check installed MongoDB**
```bash
mongo --version
```

### **Start MongoDB (Windows)**
```bash
mongod
```

### **Connect to MongoDB shell**
```bash
mongosh
```

### **MongoDB Shell Commands**
```javascript
// List databases
show databases

// Use specific database
use samvidhan-gyan

// List collections
show collections

// Count documents
db.users.countDocuments()

// Find all users
db.users.find()

// Find specific user
db.users.find({ email: "john@example.com" })

// Count topics
db.topics.countDocuments()

// View sample topic
db.topics.findOne()
```

---

## 🛡️ Security Best Practices

### **1. Password Security**
```javascript
// ✅ CORRECT - Hashed
password: "$2b$10$N9qo8uLOickgx2ZMRZoSye..."

// ❌ WRONG - Plain text
password: "password123"
```

### **2. Sensitive Fields**
```javascript
// Hide password by default
userSchema.set('select', { password: false });

// Only include when needed
await User.findOne(email).select('+password');
```

### **3. Database Backups**
- Regular MongoDB backups (daily/weekly)
- Store backups in separate location
- Test recovery procedures

### **4. Access Control**
- Use strong MongoDB authentication
- Enable IP whitelisting
- Limit database user privileges

---

## 📈 Performance Tips

### **Indexing**
```javascript
// Index frequently searched fields
userSchema.index({ email: 1 });
topicSchema.index({ userPaths: 1 });
```

### **Query Optimization**
```javascript
// ✅ GOOD - Only fetch needed fields
await User.find().select('name email userPath');

// ❌ BAD - Fetch entire documents
await User.find();
```

### **Pagination**
```javascript
// Get 10 topics per page
const topics = await Topic.find()
  .limit(10)
  .skip(pageNumber * 10);
```

---

## 🐛 Common Errors & Solutions

### **Error: MongoDB Connection Failed**
```
Solution: Ensure MongoDB is running
Command: mongod (Windows) or brew services start mongodb-community (Mac)
```

### **Error: E11000 duplicate key error**
```
Cause: Trying to save duplicate email
Solution: Check if email already exists before creating user
```

### **Error: Cannot find module 'mongoose'**
```
Solution: Install mongoose
Command: npm install mongoose
```

### **Error: No results returned**
```
Solution: Check query syntax and field names
Example: { email: "john@example.com" } ← exact field names
```

---

## 📋 Samvidhan Gyan Database Workflow

```
User Signup
    ↓
1. User enters name, email, password
2. Backend validates input
3. Check if email already exists in MongoDB
4. Hash password with bcryptjs
5. Create new User document
6. Save to users collection
    ↓
Successful Registration

User Login
    ↓
1. User enters email, password
2. Query users collection for email
3. Include password field
4. Compare entered password with stored hash
5. If match → Generate JWT token
6. Return token to frontend
    ↓
Successful Login → Access granted

Learning Progress
    ↓
1. User completes a topic
2. Add topicId to completedTopics array
3. Update user document in MongoDB
    ↓
4. User takes a quiz
5. Record score: { topicId, score, date }
6. Push to quizScores array
7. Update user document
    ↓
Dashboard shows progress
```

---

## 🎯 Key Takeaways

1. **MongoDB stores data as JSON-like documents** (flexible, not rigid tables)
2. **3 main collections**: Users, Topics, Quizzes
3. **Mongoose provides structure** with schemas and models
4. **Passwords are hashed** for security (never plain text)
5. **CRUD operations** (Create, Read, Update, Delete) manage data
6. **Indexes improve performance** on frequently queried fields
7. **Production uses MongoDB Atlas** (cloud-hosted MongoDB)
8. **Data persists** even after app restarts

---

## 📚 Resources

- **MongoDB Official**: https://www.mongodb.com
- **Mongoose Docs**: https://mongoosejs.com
- **MongoDB Atlas**: https://www.mongodb.com/cloud/atlas
- **BSON Format**: https://bsonspec.org

