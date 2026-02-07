# React User Management CRUD Application

### DeltaSigma Assignment

A simple React-based CRUD (Create, Read, Update, Delete) web application for managing user data.  
The application is designed with **extensibility** in mind, allowing new form fields to be added with minimal code changes.

---

## 🛠 Tech Stack

- React
- TypeScript
- Vite
- Material UI (MUI)
- JSON Server (Mock API)
- Axios

---

## 🚀 Setup Instructions

### 1. Clone the repository

```bash
git clone <repository-url>
cd <project-folder>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the mock API server

```bash
npm run api
```

This starts the JSON Server at:

```
http://localhost:3001
```

---

## 🔧 Environment Variables

Create a `.env` file in the project root with the following variable:

```env
VITE_API_URL=http://localhost:3001
```

This variable is used to configure the base URL for the API.

---

### 4. Start the React application

```bash
npm run dev
```

The application will be available at:

```
http://localhost:5173
```

---

## 📌 Application Features

- Create, read, update, and delete users
- Schema-driven dynamic form rendering
- Input validation with user-friendly error messages
- Reusable form for both create and edit operations
- Clean and responsive UI using Material UI
- Proper loading and error handling for API calls

---

## 🧩 Adding New Fields to the Form (Extensibility)

The form is built using a **configuration-driven approach**.

To add a new field (for example, `Date of Birth` or `Address`):

1. Open the configuration file:

```
src/config/userFormConfig.ts
```

2. Add a new field configuration:

```ts
{
  name: "dob",
  label: "Date of Birth",
  type: "date",
  required: true
}
```

The form UI, validation, and submission logic will automatically adapt without any additional code changes.

---

## 🧠 Design Decisions & Assumptions

- A schema-based form configuration is used to ensure extensibility and reduce repetitive UI code.
- A single reusable form component handles both create and update operations.
- API logic is separated using a custom hook (`useUsers`) for better maintainability.
- JSON Server is used as a mock backend to simulate real API interactions.
- Material UI is used to provide a clean and accessible user interface.
- Environment variables allow easy replacement of the mock API with a real backend in the future.

---

## 👤 Author

Kulashekar Inkollu
kulashekarinkollu@gmail.com


## 🌐 Live Demo

The application is deployed on Vercel:

🔗 https://deltasigma.vercel.app/

> Note: The deployed version showcases the frontend functionality.
> The mock API (JSON Server) is intended for local development and is not deployed.
