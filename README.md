# LeadDesk Mini

LeadDesk Mini is a production-ready full-stack lead capture application built for the **Digital Heroes Full Stack Development Assignment**.

The application provides a public landing page where potential clients can submit their details and a secure admin dashboard where administrators can manage leads.

---

## 🚀 Live Demo

**Landing Page:**  
(Add your Vercel URL here)

**Admin Dashboard:**  
(Add your Vercel URL)/admin

---

## ✨ Features

### Public Landing Page
- Modern SaaS-style responsive UI
- Hero section
- Lead capture form
- Client-side validation using React Hook Form & Zod
- Server-side validation
- Loading states
- Success and error notifications
- Stores leads in Supabase PostgreSQL

### Admin Dashboard
- Secure login using Supabase Authentication
- Protected routes
- Session persistence
- Dashboard statistics
- Search leads by name or email
- Filter leads by status
- Update lead status:
  - New
  - Contacted
  - Closed
- Newest leads displayed first
- Logout functionality

---

## 🛠 Tech Stack

### Frontend
- React
- Vite
- TypeScript
- Tailwind CSS
- React Router
- React Hook Form
- Zod
- Lucide React
- React Hot Toast

### Backend
- Supabase
- PostgreSQL
- Supabase Authentication

### Deployment
- Vercel

---

## 📂 Project Structure

```
LeadDesk/
│
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
│
├── supabase/
├── .env.example
├── package.json
└── README.md
```

---

## 🗄 Database Schema

### leads

| Column | Type |
|---------|------|
| id | UUID |
| name | Text |
| email | Text |
| budget | Text |
| message | Text |
| status | Text |
| created_at | Timestamp |
| updated_at | Timestamp |

Default Status:

```
New
```

---

## 🔐 Authentication

The admin dashboard uses **Supabase Authentication**.

Features include:

- Email/password login
- Protected admin routes
- Session persistence
- Secure logout
- Automatic redirect for unauthenticated users

---

## ⚙ Environment Variables

Create a `.env` file in the project root.

```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

---

## 💻 Installation

Clone the repository:

```bash
git clone https://github.com/sudarshanpani891-dot/LeadDesk.git
```

Move into the project:

```bash
cd LeadDesk
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

---

## 🚀 Deployment

This project is deployed using **Vercel**.

Deployment Steps:

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Add the environment variables:
   - VITE_SUPABASE_URL
   - VITE_SUPABASE_ANON_KEY
4. Deploy the application.

---

## 📋 Admin Credentials

Email:

```
your-admin-email@example.com
```

Password:

```
your-password
```

Replace these with your test credentials before submission.

---

## 🧪 Testing

The application has been tested for:

- Lead submission
- Form validation
- Authentication
- Search functionality
- Status updates
- Responsive layout
- Protected routes

---

## 🤖 AI Usage

AI tools were used to assist with project planning, code generation, debugging, and documentation. All generated code was reviewed, integrated, tested, and adapted to meet the assignment requirements.

---

## 📄 Assignment Requirement

Every page contains the required footer:

> **Built for Digital Heroes Training Task**

linked to:

https://digitalheroesco.com

---

## 👨‍💻 Author

**Sudarshan Pani**

GitHub:
https://github.com/sudarshanpani891-dot

---

## 📜 License

This project was created solely for the **Digital Heroes Full Stack Development Internship Assignment**.
