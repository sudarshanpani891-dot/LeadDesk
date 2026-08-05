# 🚀 LeadDesk Mini

A modern full-stack lead management application built for the **Digital Heroes Full Stack Development Assignment**.

LeadDesk Mini enables businesses to collect leads through a beautiful public landing page and manage them securely through an authenticated admin dashboard.

---

## 🌐 Live Demo

**Website:**  
[https://panii-vercel-url.vercel.app](https://lead-desk-hazel.vercel.app/)

**Admin Dashboard:**  
[https://panii-vercel-url.vercel.app/admin](https://vercel.com/looser3/lead-desk/GJwHDNFMLYkaqZ16y2GTycRY7kq9)

---

## 📂 GitHub Repository

https://github.com/sudarshanpani891-dot/LeadDesk

---

# ✨ Features

## Public Landing Page

- Modern and responsive SaaS-style UI
- Hero section
- Lead capture form
- Client-side validation using React Hook Form + Zod
- Server-side validation
- Loading indicators
- Success & error toast notifications
- Stores submitted leads in Supabase PostgreSQL

---

## Admin Dashboard

- Secure login using Supabase Authentication
- Protected routes
- Persistent user sessions
- Dashboard statistics
- Search leads by name or email
- Filter leads by status
- Update lead status:
  - New
  - Contacted
  - Closed
- Latest leads displayed first
- Secure logout

---

# 🛠 Tech Stack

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

# 📁 Project Structure

```
LeadDesk
│
├── public
├── src
│   ├── components
│   ├── hooks
│   ├── lib
│   ├── pages
│   ├── services
│   ├── types
│   ├── App.tsx
│   └── main.tsx
│
├── supabase
├── .env.example
├── package.json
└── README.md
```

---

# 🗄 Database Schema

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

Default Status

```
New
```

---

# 🔐 Authentication

The admin dashboard uses **Supabase Authentication** with:

- Email & Password Login
- Protected Routes
- Session Persistence
- Secure Logout
- Automatic Redirection for Unauthorized Users

---

# ⚙ Environment Variables

Create a `.env` file in the project root.

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

---

# 💻 Getting Started

### Clone the Repository

```bash
git clone https://github.com/sudarshanpani891-dot/LeadDesk.git
```

### Navigate into the Project

```bash
cd LeadDesk
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

The application will be available at:

```
http://localhost:5173
```

---

# 🚀 Deployment

This project is deployed on **Vercel**.

Deployment Steps

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Configure the following environment variables:

```
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
```

4. Deploy the project.

---

# 🔑 Test Credentials

Use the following credentials to access the admin dashboard:

Email

```
your-admin-email@example.com
```

Password

```
your-password
```

> Replace these with your testing credentials before submission.

---

# 🧪 Testing

The application has been manually tested for:

- Lead submission
- Form validation
- Authentication
- Protected routes
- Search functionality
- Status updates
- Dashboard statistics
- Responsive layout
- Error handling

---

# 🤖 AI Usage

AI-assisted tools were used during the development process for brainstorming, implementation guidance, debugging, and documentation improvements. Every AI-generated suggestion was reviewed, modified where necessary, and thoroughly tested before being integrated into the final project.

---

# 📋 Assignment Compliance

This project fulfills the Digital Heroes assignment requirements by including:

- Public lead capture page
- Secure admin dashboard
- Authentication
- Lead management
- Search & filtering
- Responsive design
- Production deployment
- Footer containing:

> **Built for Digital Heroes Training Task**

linked to:

https://digitalheroesco.com

---

# 📸 Screenshots

> Add screenshots of:
>
> - Landing Page<img width="1917" height="910" alt="image" src="https://github.com/user-attachments/assets/34fe284f-78d2-43ab-92c6-7e4224384162" />

> - Login Page<img width="1918" height="912" alt="Screenshot 2026-07-24 224101" src="https://github.com/user-attachments/assets/d84a106a-6c9f-4807-b760-cac5b4ca8709" />


> - Admin Dashboard<img width="1917" height="917" alt="image" src="https://github.com/user-attachments/assets/1f7dd4ae-f697-4fe0-ab24-95a929e766ae" />


---

# 👨‍💻 Author

**Sudarshan Pani**

GitHub  
https://github.com/sudarshanpani891-dot

LinkedIn  
(Add your LinkedIn profile)

---

# 📄 License

This project was developed solely for the **Digital Heroes Full Stack Development Assignment** and is intended for educational and evaluation purposes.

This project was created solely for the **Digital Heroes Full Stack Development Internship Assignment**.
