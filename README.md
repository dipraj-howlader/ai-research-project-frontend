# 📚 AI-Powered Research Paper Analysis Platform

## Backend Code : https://github.com/dipraj-howlader/ai-research-project-backend

> A full-stack web application that uses RAG (Retrieval-Augmented Generation) and AI to automatically analyze research papers, identify research gaps, and suggest future work directions.

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react)
![Flask](https://img.shields.io/badge/Flask-3.0.0-000000?logo=flask)
![Python](https://img.shields.io/badge/Python-3.9+-3776AB?logo=python)
![AI](https://img.shields.io/badge/AI-Google%20Gemini-4285F4?logo=google)

---

## 🎯 Overview

This platform revolutionizes research paper analysis by leveraging AI to extract insights, identify gaps, and suggest future research directions. Built with modern technologies and powered by Google's Gemini AI, it helps researchers, students, and academics save hours of manual analysis.

### ✨ Key Features

- 🤖 **AI-Powered Analysis**: Automatic extraction of summaries, key findings, and methodology
- 🎯 **Research Gap Detection**: Identifies limitations and missing elements in research
- 🚀 **Future Work Suggestions**: AI-generated recommendations for future research directions
- 📄 **PDF Processing**: Upload and analyze research papers instantly
- 👤 **User Authentication**: Secure signup/login system
- 💎 **Premium Tiers**: Free (3 papers) and Premium (unlimited) plans
- 📊 **Paper Management**: Save, view, and delete analyzed papers
- 🎨 **Modern UI**: Clean, responsive interface built with React and Tailwind CSS

---

## 📸 Screenshots

## Login menu

![Login Screenshot](https://i.ibb.co.com/99TPw0KP/Screenshot-2025-12-17-122658.png)

### Dashboard - Upload & Analyze Papers
![Dashboard Screenshot](https://i.ibb.co.com/jZzvFGnj/Screenshot-2025-12-17-122857.png)
*Upload PDFs and view your analyzed papers*

### AI Analysis Results
![Analysis Screenshot](https://i.ibb.co.com/8LQynTJM/Screenshot-2025-12-17-122836.png)
*Comprehensive AI-generated insights: Summary, Key Findings, Methodology, Research Gaps, and Future Work*

### Pricing Plans
![Pricing Screenshot](https://i.ibb.co.com/v6vThcQ1/Screenshot-2025-12-17-122912.png)
*Choose between Free and Premium plans*

---

## 🏗️ Architecture

### Technology Stack

**Frontend:**
- ⚛️ React 18.2.0
- 🎨 Tailwind CSS (via CDN)
- 🔀 React Router v6
- 📡 Axios for API calls
- 🎨 Lucide React (icons)

**Backend:**
- 🐍 Python 3.9+
- 🌶️ Flask 3.0.0
- 🗄️ SQLite (SQLAlchemy ORM)
- 🔐 JWT Authentication (Flask-JWT-Extended)
- 🔒 Bcrypt for password hashing
- 📄 PyPDF2 for PDF text extraction

**AI & APIs:**
- 🤖 Google Gemini API (FREE tier)
- 💳 Stripe API (payment processing)

### RAG (Retrieval-Augmented Generation) Pipeline

```
PDF Upload → Text Extraction → Text Chunking → AI Analysis → Database Storage
     ↓              ↓                ↓              ↓              ↓
  User File    PyPDF2 Reader    Split into     Gemini API    SQLite DB
                              manageable       processes      saves results
                               chunks          each chunk
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm
- Python 3.9+
- Google Gemini API key (FREE - [Get it here](https://aistudio.google.com/app/apikey))
- (Optional) Stripe API keys for payments
- 
**backend/requirements.txt:**
```txt
flask==3.0.0
flask-cors==4.0.0
flask-sqlalchemy==3.1.1
flask-bcrypt==1.0.1
flask-jwt-extended==4.6.0
PyPDF2==3.0.1
stripe==7.0.0
requests==2.31.0
```

**Configure API Keys** in `backend/app.py`:
```python
# Line 34: Add your Gemini API key
GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY'

# Optional: Stripe keys for payments
stripe.api_key = 'sk_test_YOUR_STRIPE_KEY'
```

**Create uploads folder:**
```bash
mkdir uploads
```

**Run Backend:**
```bash
python app.py
```

Backend will run on `http://localhost:5000`

#### 3️⃣ Frontend Setup

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

Frontend will run on `http://localhost:3000`

---

## 🎮 Usage

### 1. Create Account
- Navigate to `http://localhost:3000`
- Click "Sign up"
- Enter your name, email, and password

### 2. Upload Research Paper
- Click the upload area on the dashboard
- Select a PDF research paper
- Wait 20-60 seconds for AI analysis

### 3. View Analysis
- Click on any paper in your list
- View comprehensive analysis:
  - 📋 **Summary**: 200-word overview
  - 🔍 **Key Findings**: Main discoveries
  - 🔬 **Methodology**: Research methods used
  - 🎯 **Research Gaps**: What's missing or could improve
  - 🚀 **Future Work**: Suggested research directions

### 4. Manage Papers
- View all uploaded papers
- Delete papers you no longer need
- Free users: 3 papers maximum
- Premium users: Unlimited papers

---

## 📊 Database Schema

### User Table
```sql
- id (Primary Key)
- email (Unique)
- password (Hashed)
- name
- is_premium (Boolean)
- premium_until (DateTime)
- created_at (DateTime)
```

### Paper Table
```sql
- id (Primary Key)
- user_id (Foreign Key → User)
- title
- filename
- filepath
- summary (AI-generated)
- key_findings (AI-generated)
- methodology (AI-generated)
- research_gaps (AI-generated)
- future_work (AI-generated)
- uploaded_at (DateTime)
```

---

## 🔐 API Endpoints

### Authentication
- `POST /api/signup` - Create new user account
- `POST /api/login` - User login
- `GET /api/user` - Get current user info (requires JWT)

### Papers
- `GET /api/papers` - Get all user's papers (requires JWT)
- `POST /api/upload-paper` - Upload and analyze paper (requires JWT)
- `GET /api/papers/:id` - Get specific paper analysis (requires JWT)
- `DELETE /api/papers/:id` - Delete paper (requires JWT)

### Payments (Optional)
- `POST /api/create-checkout-session` - Create Stripe checkout (requires JWT)
- `POST /api/webhook` - Stripe webhook handler

---

## 🎨 Frontend Structure

```
frontend/
├── public/
│   └── index.html           # Main HTML with Tailwind CDN
├── src/
│   ├── App.js              # Main app component with routing
│   ├── index.js            # React entry point
│   ├── services/
│   │   └── api.js          # API service layer (Axios)
│   └── components/
│       ├── Auth/
│       │   ├── Login.js    # Login page
│       │   └── Signup.js   # Signup page
│       ├── Dashboard.js     # Main dashboard
│       └── Pricing.js       # Pricing page
└── package.json
```

---

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the backend folder:

```env
# Flask
SECRET_KEY=your-secret-key-here
JWT_SECRET_KEY=your-jwt-secret-here

# Google Gemini API
GEMINI_API_KEY=AIzaSy...your-key-here

# Stripe (Optional)
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PRICE_ID=price_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Database
DATABASE_URI=sqlite:///research_platform.db
```

### Generate Secret Keys

```python
import secrets
print("SECRET_KEY:", secrets.token_hex(32))
print("JWT_SECRET_KEY:", secrets.token_hex(32))
```

---

## 🤖 AI Model Information

This platform uses **Google Gemini Pro** via REST API:

- **Model**: `gemini-pro`
- **API**: Google Generative AI REST API
- **Cost**: FREE tier (60 requests/min, 1,500/day)
- **Context**: Up to 8,000 characters per request
- **Output**: Up to 1,000 tokens per response

### Why Gemini?
- ✅ Completely FREE
- ✅ High-quality analysis
- ✅ Fast response times
- ✅ No credit card required
- ✅ Generous rate limits

---

## 💎 Premium Features

### Free Tier
- ✅ 3 papers maximum
- ✅ Full AI analysis
- ✅ All features unlocked

### Premium Tier ($29/month)
- ✅ Unlimited papers
- ✅ Priority support
- ✅ Advanced insights
- ✅ Export features (coming soon)

---

## 🐛 Troubleshooting

### "Invalid token" Error
1. Clear browser storage: `localStorage.clear()`
2. Delete database: `rm backend/research_platform.db`
3. Restart backend: `python app.py`
4. Create new account

### "Could not extract text from PDF"
- PDF might be scanned image (needs OCR)
- Try a different PDF with actual text
- Ensure PDF is not password-protected

### "Gemini API Error"
- Check API key is correct
- Verify you haven't exceeded free tier limits (60/min)
- Wait 1 minute and try again

### CORS Errors
- Ensure backend is running on port 5000
- Check frontend is accessing `http://localhost:5000`

---

## 🚀 Deployment

### Frontend (Vercel/Netlify)

1. Build the app:
```bash
cd frontend
npm run build
```

2. Deploy the `build` folder to Vercel or Netlify

3. Update API URL in `src/services/api.js`:
```javascript
const API_URL = 'https://your-backend-url.com/api';
```

### Backend (Heroku/Railway/Render)

1. Create `Procfile`:
```
web: gunicorn app:app
```

2. Install gunicorn:
```bash
pip install gunicorn
pip freeze > requirements.txt
```

3. Deploy to Heroku/Railway/Render

4. Set environment variables in platform dashboard

---

## 📈 Future Enhancements

- [ ] 📊 Export analysis as PDF/Word
- [ ] 🔍 Advanced search and filtering
- [ ] 📝 Note-taking on papers
- [ ] 🤝 Collaboration features
- [ ] 📚 Literature review generator
- [ ] 🎯 Citation management
- [ ] 📧 Email notifications
- [ ] 🌐 Multi-language support
- [ ] 🔬 Compare multiple papers
- [ ] 📱 Mobile app

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---


---

## 🙏 Acknowledgments

- [Google Gemini API](https://ai.google.dev/) for FREE AI capabilities
- [Flask](https://flask.palletsprojects.com/) for the backend framework
- [React](https://react.dev/) for the frontend library
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Stripe](https://stripe.com/) for payment processing

---

## ⭐ Star This Repository

If you find this project helpful, please give it a star! It helps others discover this tool.

---

<div align="center">
  
### Built with ❤️ for Researchers and Students

**Happy Researching! 🚀📚**

</div>