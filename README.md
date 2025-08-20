# Smart Expenses Tracker

**Smart Expenses Tracker** is a full-stack application built with **Angular 19** on the frontend and **Node.js + Express + MongoDB** on the backend. It provides role-based access control where admins can manage expenses and users can view their dashboard. The app demonstrates modern Angular features, token-based authentication, and secure API integration.  

---

## Features

- **Role-Based Access**  
  - Admins can **create, read, update, delete** expenses.  
  - Regular users see a **dashboard with “My Expenses” and logout** (read-only).  

- **Authentication & Authorization**  
  - JWT-based authentication with token storage in `localStorage`.  
  - Role-based route guarding.  

- **Angular 19 Standalone Components**  
  - Modular, reusable components using the latest Angular 19 standalone API.  
  - Forms integration with `FormsModule` and HTTP calls with `HttpClientModule`.  

- **Backend API**  
  - Express.js + MongoDB REST API.  
  - Admins can manage expenses via Postman or UI.  
  - Users can fetch their own data securely.  

- **reCAPTCHA Integration**  
  - Optional Google reCAPTCHA v2/v3 for form security (manual Angular integration).  

- **Clean & Modern Design**  
  - Minimal Tailwind CSS styling for readability and responsiveness.  

---

## Installation

### Frontend/Backend

1. Clone the repository:
```bash
git clone (https://github.com/yunusbutt676-commits/mean-SET.git)
cd SmartET (Backend)
cd smart (Frontend)
