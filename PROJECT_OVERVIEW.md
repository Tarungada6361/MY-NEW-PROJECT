# Samvidhan Gyan - Project Overview

## 🎯 Project Purpose
**Samvidhan Gyan** is an educational web/mobile application designed to teach users about the **Indian Constitution** in an interactive, age-appropriate manner. The app provides tailored learning paths for different age groups.

---

## 📱 Key Features

### 1. **User Authentication System**
- **Login & Signup**: Secure email/password-based authentication
- **JWT Tokens**: Secure session management using JSON Web Tokens
- **Password Hashing**: Passwords are encrypted using bcryptjs
- **Protected Routes**: Only authenticated users can access learning content

**How it works:**
- New users create an account with email and password
- Existing users log in with credentials
- Token stored in localStorage for session persistence
- Invalid credentials show "Invalid credentials" error

### 2. **Age-Based Learning Paths**
The app offers three customized learning paths:

#### **👦 Teenager Path**
- Simplified explanations of constitutional concepts
- Focus on fundamental rights and duties
- Interactive quizzes suitable for teens

#### **👨 Youth Path**
- Intermediate-level content
- Detailed constitutional provisions
- Critical thinking questions

#### **👴 Senior Citizen Path**
- Comprehensive historical context
- Deep dive into constitutional articles
- References to landmark judgments

### 3. **Interactive Learning Features**

#### **📚 Awareness Topics**
- Structured topics on constitutional subjects
- Expandable content sections
- Visual icons for easy navigation
- Click to view detailed topic information

#### **🎯 AI Quiz**
- Automated quiz generation based on topics
- Multiple choice questions
- Immediate feedback on answers
- Score tracking and progress

#### **💬 Chat Sahayak (AI Assistant)**
- Real-time chatbot assistance
- Answers constitutional questions
- Provides explanations and context
- Available 24/7

#### **💡 Did You Know?**
- Interesting constitutional facts
- Auto-rotating carousel
- Educational trivia
- Engagement booster

### 4. **User Dashboard**
- **Learning Progress Tracker**: Shows topics completed
- **Quiz Statistics**: Number of quizzes taken
- **Daily Streak**: Maintains consistency
- **Quick Actions**: Easy navigation to features
- **Achievement Badge System**: Rewards for milestones

---

## 🏗️ Technical Architecture

### **Frontend (React + Vite)**
```
Client Application
├── Pages
│   ├── LoginPage (Authentication)
│   ├── LandingPage (Home/Info)
│   ├── UserPathSelection (Choose age group)
│   ├── UserPathSection (Content display)
│   ├── Dashboard (Progress tracking)
│   └── TopicDetail (Individual topic view)
├── Components
│   ├── AIQuiz (Quiz interface)
│   ├── ChatSahayak (Chat interface)
│   ├── AITools (Tools hub)
│   ├── DidYouKnow (Facts carousel)
│   └── TopicDetail (Topic content)
├── Config
│   └── apiConfig.js (Smart API routing)
└── Utils
    └── logoutHandler.js (Session management)
```

### **Backend (Express.js + MongoDB)**
```
API Server
├── Routes
│   ├── /api/auth (Login, Register, Logout)
│   ├── /api/topics (Get topics list)
│   ├── /api/quiz (Quiz endpoints)
│   └── /api/health (Server status)
├── Controllers
│   ├── authController.js
│   ├── topicController.js
│   └── quizController.js
├── Models
│   ├── User (User profile & progress)
│   ├── Topic (Constitutional topics)
│   └── Quiz (Quiz questions)
└── Middleware
    ├── cors.js (Cross-Origin handling)
    └── auth.js (JWT verification)
```

### **Database (MongoDB)**
- **Users Collection**: Stores user profiles, passwords, learning progress
- **Topics Collection**: Constitutional topics and content
- **Quiz Collection**: Quiz questions and answers

---

## 🔐 Security Features

### **Authentication**
- Secure login with JWT tokens
- Password hashing with bcryptjs (salt rounds: 10)
- Token expiration (7 days)
- Protected API endpoints with middleware

### **CORS (Cross-Origin Resource Sharing)**
- Flexible CORS policy for mobile apps
- Supports Android emulator (10.0.2.2)
- Allows localhost for development
- Production domain support

### **Data Protection**
- Passwords never stored in plaintext
- Sensitive data cleared on logout
- Session tokens validated on each request

---

## 📡 API Endpoints

### **Authentication**
```
POST /api/auth/register
- Register new user
- Body: { name, email, password, userPath }
- Returns: { success, token, user }

POST /api/auth/login
- Login with email & password
- Body: { email, password }
- Returns: { success, token, user }
```

### **Topics**
```
GET /api/topics
- Fetch all topics
- Returns: Array of topic objects

GET /api/topics/:pathId
- Fetch topics for specific age path
- Returns: Topics filtered by path
```

### **Quiz**
```
GET /api/quiz/:topicId
- Fetch quiz for topic
- Returns: Quiz questions

POST /api/quiz/submit
- Submit quiz answers
- Body: { topicId, answers, userScore }
- Returns: { success, score, feedback }
```

---

## 🚀 User Flow

```
1. User Opens App
   ↓
2. Login/Signup Page
   ├─ New User: Fill signup form → Create account
   └─ Existing User: Login with email/password
   ↓
3. Age Selection (Choose Path)
   ├─ 👦 Teenager
   ├─ 👨 Youth
   └─ 👴 Senior Citizen
   ↓
4. Learning Content
   ├─ View Topics
   ├─ Read Content
   ├─ Take Quizzes
   ├─ Chat with AI
   └─ Learn Facts
   ↓
5. Track Progress
   ├─ Dashboard
   ├─ Completed Topics
   └─ Quiz Scores
   ↓
6. Logout
   └─ Clear session → Back to Login
```

---

## 🎨 UI/UX Features

### **Color Scheme**
- **Primary**: #FF6B35 (Orange) - Action buttons
- **Secondary**: #004E89 (Blue) - Text/Accents
- **Gradient**: #667eea → #764ba2 (Purple) - Login/Auth pages
- **Background**: Light gradient for readability

### **Responsive Design**
- Mobile-first approach
- Adapts from 320px to 1920px+ screens
- Touch-friendly buttons on mobile
- Optimized layouts for tablets

### **Accessibility**
- ARIA labels for screen readers
- Semantic HTML structure
- Keyboard navigation support
- High contrast text

---

## 📊 Data Models

### **User Schema**
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  userPath: String (teenager/youth/senior_citizen),
  completedTopics: [String],
  quizScores: [{ topicId, score, date }],
  savedFacts: [String],
  createdAt: Date
}
```

### **Topic Schema**
```javascript
{
  id: String,
  title: String,
  description: String,
  content: String (detailed explanation),
  category: String,
  userPaths: [String] (which age groups can access),
  difficulty: String (easy/medium/hard),
  icon: String (emoji)
}
```

### **Quiz Schema**
```javascript
{
  topicId: String,
  title: String,
  questions: [{
    question: String,
    options: [String],
    correctAnswer: String,
    explanation: String
  }],
  difficulty: String
}
```

---

## 🔧 Development Setup

### **Requirements**
- Node.js (v18+)
- MongoDB (local or Atlas)
- npm or yarn

### **Installation**
```bash
# Clone repository
git clone <repo>

# Frontend setup
cd sdpfinalsatya
npm install
npm run dev

# Backend setup (in separate terminal)
cd backend
npm install
npm run dev
```

### **Environment Variables** (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/samvidhan-gyan
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

---

## 🧪 Testing the App

### **Desktop Browser**
1. Open `http://localhost:5173`
2. Sign up with email/password
3. Select age group
4. Explore topics and features

### **Android Emulator**
1. Backend configured for Android emulator (10.0.2.2)
2. CORS allows requests from mobile apps
3. Smart API routing handles both environments

### **Test Credentials**
After signup, use same email/password to login.

---

## 📈 Features Roadmap

### **Current (v1.0)**
✅ User Authentication
✅ Age-based Paths
✅ Topic Viewing
✅ Logout functionality
✅ Responsive Design
✅ CORS-enabled Backend

### **Future (v2.0)**
- [ ] Progress bar for topics
- [ ] Bookmarking/Favorites
- [ ] Social sharing
- [ ] Offline mode
- [ ] Video content
- [ ] Advanced search
- [ ] User profiles
- [ ] Leaderboard
- [ ] Certificates
- [ ] Multi-language support

---

## 💡 Key Benefits

### **For Students**
- Structured learning by age group
- Interactive and engaging content
- AI assistance available anytime
- Track your progress visually

### **For Educators**
- Analytics on student performance
- Topic-wise difficulty tracking
- Customizable learning paths
- Real-time feedback

### **For the Platform**
- Scalable architecture
- Secure authentication
- Mobile-ready design
- Easy to extend with new features

---

## 🎓 Educational Value

This app makes learning about the **Indian Constitution** accessible and engaging by:
1. **Simplifying Complex Topics**: Breaking down constitutional articles into digestible pieces
2. **Age-Appropriate Content**: Different depths for different age groups
3. **Interactive Learning**: Quizzes, facts, and AI assistance
4. **Visual Design**: Color-coded, icon-based navigation
5. **Accessibility**: Available 24/7 on web and mobile

---

## 📞 Support & Troubleshooting

### **Connection Errors**
- Ensure backend is running on port 5000
- Check MongoDB connection
- Verify CORS configuration

### **Login Issues**
- Verify email exists in database
- Check password is correct
- Clear browser localStorage if needed

### **Performance**
- Clear browser cache
- Check internet connection
- Restart development servers if needed

---

## 🏆 Conclusion

**Samvidhan Gyan** demonstrates a modern, full-stack educational application combining:
- Secure backend architecture
- Responsive frontend design
- Smart API integration
- User-friendly interfaces
- Scalable database structure

This project can be deployed to cloud platforms (AWS, Azure, Heroku) for production use.

