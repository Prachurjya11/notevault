# Note Vault

A modern full-stack web application for personal note management, built with the MERN stack. Note Vault allows users to create, organize, and manage their personal notes with features like categories, tags, search, and pinning.

## ✨ Features

- **🔐 User Authentication** - Secure registration and login with JWT tokens
- **📝 Note Management** - Create, read, update, and delete notes
- **📌 Pin Notes** - Pin important notes for quick access
- **🏷️ Categories & Tags** - Organize notes with custom categories and tags
- **🔍 Advanced Search** - Search notes by title, content, or tags
- **🎯 Filter & Sort** - Filter by category, pin status, and more
- **👤 User Profiles** - Manage user information and preferences
- **📱 Responsive Design** - Works seamlessly on desktop and mobile devices
- **🎨 Modern UI** - Clean, intuitive interface with smooth animations

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern React with hooks
- **React Router v6** - Client-side routing
- **Axios** - HTTP client for API calls
- **Lucide React** - Beautiful icon library
- **CSS3** - Custom CSS with variables and modern features
- **Vite** - Fast build tool and development server

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
note-vault/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── context/         # React context providers
│   │   ├── services/        # API service layer
│   │   └── assets/          # Static assets
│   ├── public/              # Public assets
│   ├── package.json         # Frontend dependencies
│   └── vite.config.js       # Vite configuration
│
├── backend/                  # Express.js backend API
│   ├── controllers/         # Route controllers
│   ├── models/              # Mongoose schemas
│   ├── routes/              # API routes
│   ├── middleware/          # Custom middleware
│   ├── config/              # Configuration files
│   ├── package.json         # Backend dependencies
│   └── server.js            # Main server file
│
├── README.md                # This file
└── .gitignore              # Git ignore rules
```

## 🚀 Getting Started

### Prerequisites

Before running this application, make sure you have:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **MongoDB Atlas Account** - [Sign up](https://www.mongodb.com/atlas)
- **Git** - [Download](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone <your-github-url>
cd note-vault
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

### 3. Configure Environment Variables

Edit `backend/.env` with your actual values:

```env
# Database Configuration - REQUIRED
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/note_vault

# JWT Secret - REQUIRED (use a strong, random string)
JWT_SECRET=your_super_secure_jwt_secret_key_here

# Server Configuration
PORT=5000
NODE_ENV=development
```

**⚠️ Important Security Notes:**
- Never commit the `.env` file to version control
- Use a strong, unique JWT secret (32+ characters)
- Keep your MongoDB credentials secure

### 4. MongoDB Atlas Setup

1. **Create MongoDB Atlas Account**
   - Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Sign up for a free account

2. **Create a Cluster**
   - Create a new cluster (free tier available)
   - Choose a cloud provider and region

3. **Create Database User**
   - Go to Database Access
   - Add a new database user with password
   - Grant "Read and write to any database" permissions

4. **Configure Network Access**
   - Go to Network Access
   - Add IP Address: `0.0.0.0/0` (allows access from anywhere)
   - *Note: For production, use specific IP addresses*

5. **Get Connection String**
   - Go to Clusters → Connect → Connect your application
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Update `MONGO_URI` in your `.env` file

### 5. Frontend Setup

```bash
# Navigate to frontend directory (from root)
cd frontend

# Install dependencies
npm install

# Create environment file (optional)
cp .env.example .env
```

Configure `frontend/.env` (optional):
```env
# Backend API URL (only needed if backend is not on localhost:5000)
VITE_API_BASE_URL=http://localhost:5000/api
```

### 6. Running the Application

#### Development Mode

**Start Backend** (Terminal 1):
```bash
cd backend
npm run dev
```
Backend will run on `http://localhost:5000`

**Start Frontend** (Terminal 2):
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:5173`

#### Production Mode

**Build Frontend**:
```bash
cd frontend
npm run build
```

**Start Backend**:
```bash
cd backend
npm start
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Notes
- `GET /api/notes` - Get all user notes (with optional filters)
- `POST /api/notes` - Create new note
- `GET /api/notes/:id` - Get single note
- `PUT /api/notes/:id` - Update note
- `DELETE /api/notes/:id` - Delete note
- `PUT /api/notes/:id/pin` - Toggle pin status

### Categories
- `GET /api/categories` - Get all user categories
- `POST /api/categories` - Create new category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Profile
- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update user profile

### Query Parameters

**GET /api/notes** supports:
- `search` - Search in title, content, and tags
- `category` - Filter by category name
- `pinned` - Filter by pin status (true/false)

Example: `/api/notes?search=meeting&category=work&pinned=true`

## 🔐 Authentication

All API endpoints except registration and login require authentication:

```javascript
// Include JWT token in request headers
Authorization: Bearer <your_jwt_token>
```

Tokens are automatically handled by the frontend application.

## 🎨 Design System

The application features a modern design system with:
- **CSS Custom Properties** - Consistent colors, spacing, and typography
- **Component-based Styles** - Reusable UI components
- **Responsive Design** - Mobile-first approach
- **Smooth Animations** - Enhanced user experience
- **Dark/Light Theme Support** - (Future enhancement)

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🚀 Deployment

### Frontend Deployment Options
- **Netlify** (Recommended) - Automatic deployments from Git
- **Vercel** - Fast deployments with optimizations
- **GitHub Pages** - Free hosting for static sites

### Backend Deployment Options
- **Railway** (Recommended) - Easy Node.js deployments
- **Heroku** - Popular platform with MongoDB add-ons
- **DigitalOcean** - App Platform with database options

### Production Checklist
- [ ] Use strong JWT secret (32+ characters)
- [ ] Configure CORS for production domains
- [ ] Set up MongoDB Atlas with proper access controls
- [ ] Enable HTTPS for both frontend and backend
- [ ] Set NODE_ENV=production
- [ ] Configure proper error logging
- [ ] Set up monitoring and health checks

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built as part of an internship program
- Inspired by modern note-taking applications
- Uses open-source libraries and frameworks

---

**Happy Note Taking! 📝✨**