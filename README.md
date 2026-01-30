# SDG-9 Infrastructure Management Platform

**🎯 Demo Pitch**: *"We built a role-based infrastructure management web platform aligned with SDG 9, enabling administrators and managers to monitor projects, assets, and progress efficiently."*

A full-stack web application for managing infrastructure projects aligned with **UN Sustainable Development Goal 9: Industry, Innovation and Infrastructure**. Features role-based authentication with ADMIN and MANAGER roles for comprehensive project and asset management.

## ✨ Features

### Core Functionality
- **Role-Based Authentication**: Secure JWT-based authentication with bcrypt password hashing
- **ADMIN Role**:
  - Create and manage organizations
  - Create and assign projects
  - Create users and assign them to projects
  - View all projects and resources
  - Full CRUD operations on all entities

- **MANAGER Role**:
  - View assigned projects only
  - Add progress updates to projects
  - View project assets and details
  - Track project completion status

### SDG-9 Specific Features
- **Organization Management**: Track organizations by sector and location
- **Project Tracking**: Monitor projects with statuses (Planning, In Progress, Completed, On Hold)
- **Asset Management**: Track equipment, machinery, and infrastructure condition
- **Progress Monitoring**: Timeline-based progress updates with percentage tracking
- **Visual Analytics**: Progress bars, status badges, and statistics dashboards

### UI/UX Excellence
- 🎨 Modern glassmorphism design with SDG-9 color scheme
- 📱 Fully responsive layout
- ⚡ Loading indicators and smooth animations
- 🎯 Status badges for projects and asset conditions
- 📊 Visual progress bars and charts
- 🌙 Dark theme with gradient accents

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (jsonwebtoken) + bcryptjs
- **API**: RESTful API with role-based authorization

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: Custom CSS with CSS Variables

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn package manager

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
cd "c:/Users/KAVINATHITHIYA T/Downloads/multi portal login jp"
```

### 2. Backend Setup
```bash
cd backend
npm install
```

### 3. Configure Environment Variables
Edit `backend/.env`:
```env
MONGODB_URI=mongodb://localhost:27017/sdg9-platform
# For MongoDB Atlas: mongodb+srv://<username>:<password>@cluster.mongodb.net/sdg9-platform

JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5000
```

### 4. Seed Demo Data
```bash
cd backend
npm run seed
```
This creates:
- 2 users (admin and manager)
- 4 organizations
- 6 projects
- 14 assets
- 7 progress updates

### 5. Frontend Setup
```bash
cd ../frontend
npm install
```

## 🎬 Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```
Backend runs on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend runs on `http://localhost:3000`

### Access the Application
Open your browser and navigate to: `http://localhost:3000`

## 🔑 Demo Credentials

### Admin Account
- **Email**: `admin@example.com`
- **Password**: `admin123`
- **Access**: Full system access, can create organizations, projects, and users

### Manager Account
- **Email**: `manager@example.com`
- **Password**: `manager123`
- **Access**: View assigned projects, add progress updates

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/auth/me` - Get current user (protected)

### Organizations (Protected)
- `GET /api/organizations` - List all organizations
- `GET /api/organizations/:id` - Get organization details
- `POST /api/organizations` - Create organization (ADMIN only)

### Projects (Protected)
- `GET /api/projects` - List projects (filtered by role)
- `GET /api/projects/:id` - Get project details
- `POST /api/projects` - Create project (ADMIN only)
- `PUT /api/projects/:id` - Update project

### Assets (Protected)
- `GET /api/assets` - List assets (query: projectId)
- `GET /api/assets/:id` - Get asset details
- `POST /api/assets` - Create asset
- `PUT /api/assets/:id` - Update asset

### Progress Updates (Protected)
- `GET /api/progress/:projectId` - Get project progress history
- `POST /api/progress` - Add progress update

### Users (Protected - ADMIN only)
- `GET /api/users` - List all users
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user (assign projects, change role)

## 📁 Project Structure

```
multi portal login jp/
├── backend/
│   ├── models/          # Mongoose schemas
│   │   ├── User.js
│   │   ├── Organization.js
│   │   ├── Project.js
│   │   ├── Asset.js
│   │   └── ProgressUpdate.js
│   ├── routes/          # API routes
│   │   ├── auth.js
│   │   ├── organizations.js
│   │   ├── projects.js
│   │   ├── assets.js
│   │   ├── progress.js
│   │   └── users.js
│   ├── middleware/      # Authentication middleware
│   │   └── auth.js
│   ├── scripts/         # Utility scripts
│   │   └── seedData.js
│   ├── server.js        # Express server
│   ├── package.json
│   └── .env
│
└── frontend/
    ├── src/
    │   ├── components/  # React components
    │   │   ├── Login.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── ProtectedRoute.jsx
    │   │   ├── AdminDashboard.jsx
    │   │   ├── ManagerDashboard.jsx
    │   │   ├── ProjectList.jsx
    │   │   └── ProjectDetail.jsx
    │   ├── context/     # React context
    │   │   └── AuthContext.jsx
    │   ├── App.jsx      # Main app component
    │   ├── App.css      # Styling
    │   └── main.jsx     # Entry point
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## 🎭 Role Permissions Matrix

| Feature | ADMIN | MANAGER |
|---------|-------|---------|
| Create Organizations | ✅ | ❌ |
| Create Projects | ✅ | ❌ |
| Create Users | ✅ | ❌ |
| View All Projects | ✅ | ❌ |
| View Assigned Projects | ✅ | ✅ |
| Add Progress Updates | ✅ | ✅ |
| View Assets | ✅ | ✅ |
| Manage Users | ✅ | ❌ |

## 🚢 Deployment

### Frontend (Vercel)
1. Build the frontend: `cd frontend && npm run build`
2. Deploy the `dist` folder to Vercel
3. Set environment variable for API URL if needed

### Backend (Render/Railway)
1. Push code to GitHub repository
2. Connect to Render or Railway
3. Set environment variables:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `PORT`
4. Deploy and run `npm run seed` once to populate database

## 🔐 Security Features

- ✅ Passwords hashed with bcrypt (10 salt rounds)
- ✅ JWT token-based authentication
- ✅ Role-based authorization middleware
- ✅ Protected API routes
- ✅ Input validation
- ✅ CORS enabled for cross-origin requests

## 🎨 Design Highlights

- **Color Scheme**: SDG-9 inspired blue and purple gradients
- **Typography**: Google Fonts - Inter
- **Effects**: Glassmorphism, smooth transitions, hover animations
- **Components**: Status badges, progress bars, cards, timelines
- **Responsive**: Mobile-first design approach

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check `MONGODB_URI` in `.env`
- For MongoDB Atlas, whitelist your IP address

### Port Already in Use
- Backend: Change `PORT` in `.env`
- Frontend: Vite will auto-assign a different port

### CORS Issues
- Ensure frontend proxy is set in `vite.config.js`
- Check CORS settings in `backend/server.js`

## 📄 License

MIT License - feel free to use this project for learning and development.

## 👥 Authors

Built for SDG-9 hackathon demonstration

---

**Made with ❤️ for a sustainable future through Industry, Innovation & Infrastructure**
