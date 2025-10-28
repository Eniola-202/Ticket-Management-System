# TicketFlow - React Implementation

A modern, full-featured ticket management web application built with React, Vite, and Tailwind CSS. This application provides a seamless user experience for managing support tickets with authentication, dashboard analytics, and complete CRUD operations.

## Features

### Core Functionality

## 🚀 Landing Page

- Welcoming hero section with wavy SVG background  
- Decorative circular elements  
- Box-shaped feature sections with shadows  
- Responsive design (max-width: 1440px)  
- Clear call-to-action buttons  

---

## 🔐 Authentication System

- Secure **Login** and **Signup** pages  
- Form validation with inline error messages  
- Toast notifications for authentication feedback  
- Session management using `localStorage`  
- Protected routes for authorized users only  

---

## 📊 Dashboard

- Real-time ticket statistics (**Total**, **Open**, **In Progress**, **Resolved**)  
- Completion rate visualization  
- Recent tickets overview  
- Quick action buttons  
- Performance metrics  

---

## 🎟️ Ticket Management (CRUD)

- **Create:** Add new tickets with validation  
- **Read:** View all tickets in a responsive card grid  
- **Update:** Edit existing ticket details  
- **Delete:** Remove tickets with confirmation dialog  
- **Search** functionality across titles and descriptions  
- **Filter** tickets by status  
- **Status-based color coding:**  
  - 🟢 Open: Green  
  - 🟡 In Progress: Amber  
  - ⚪ Closed: Gray  

## 🧭 Getting Started

### 🏠 First Visit
- Open the application in your browser.  
- You’ll see the **Landing Page** with the hero section.

---

### 🧑‍💻 Create an Account
1. Click **“Get Started”** or **“Sign Up”**.  
2. Fill in the registration form:  
   - **Name** (required)  
   - **Email** (required, valid format)  
   - **Password** (required, minimum 6 characters)  
3. Submit to create your account.

---

### 🔑 Login
- Use your registered credentials to log in.  
- Your session will be saved automatically.  
- You’ll be redirected to the **Dashboard**.

---

### 📊 Using the Dashboard
- View **ticket statistics** at a glance.  
- Check **completion rate** and **performance metrics**.  
- Access **recent tickets**.  
- Navigate to **Ticket Management**.

---

### 🎟️ Managing Tickets

#### ➕ Create
- Click **“New Ticket”** button.  
- Enter the following details:
  - **Title** (required, 3–100 chars)  
  - **Description** (optional, max 500 chars)  
  - **Status** (Open / In Progress / Closed)  
  - **Priority** (Low / Medium / High)  

#### 🔍 Search
- Use the search bar to find tickets quickly.

#### ⚙️ Filter
- Filter tickets by **status** using the dropdown.

#### ✏️ Edit
- Click **“Edit”** on any ticket card to modify details.

#### 🗑️ Delete
- Click **“Delete”** and confirm to remove a ticket.

---

### 🚪 Logout
- Click the **“Logout”** button in the header.  
- Your session will be cleared automatically.  
- You’ll be redirected to the **Landing Page**.

---

## 🎨 UI Components

### 🧱 Component Architecture Overview

#### 🦸‍♂️ Hero Component
- Full-width landing section.  
- Wavy SVG background at bottom edge.  
- Decorative circular elements.  
- Responsive grid layout.  
- CTA buttons for authentication.

#### 🔐 Authentication Components (Login / Signup)
- Form-based authentication.  
- Real-time validation and inline error messages.  
- Toast notifications for feedback.  
- Redirects upon successful authentication.

#### 📈 Dashboard Component
- Statistics cards with icons.  
- Status-based color coding.  
- Performance visualization.  
- Navigation cards and recent tickets list.

#### 🧾 Ticket Management Component
- Search and filter bar.  
- Responsive ticket grid layout.  
- Modal form for creating or editing tickets.  
- Status and priority badges.  
- Confirmation dialogs and toast notifications.

#### ⚙️ Footer Component
- Consistent across all pages.  
- Contains copyright information.  
- Centered and responsive layout.

## 🤝 Support

For issues or questions about this implementation, please refer to the project documentation or create an issue in the repository.

---

Built with ❤️ using **React**, **Vite**, and **Tailwind CSS** by **yours truly**!