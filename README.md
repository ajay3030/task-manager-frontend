**Task Manager Frontend Application**

This is a modern **React** application for task management, featuring user authentication. It's built with **Vite**, styled using **Tailwind CSS**, and uses the native **Fetch API** for seamless backend integration.

-----

### **Technology Stack**

  * **React 18**: A contemporary UI library utilizing hooks for efficient state management.
  * **Vite**: A blazingly fast development server and build tool that significantly improves developer experience.
  * **Tailwind CSS**: A utility-first CSS framework that allows for rapid, responsive UI development directly in the markup.
  * **React Router DOM**: Manages client-side routing, enabling navigation between different pages.
  * **React Hook Form**: A library for handling forms and validation with minimal code and high performance.
  * **Fetch API**: Used for making native HTTP requests, avoiding external dependencies like Axios.
  * **Context API**: Manages the application's authentication state, providing a simple and effective solution without the overhead of more complex state management libraries.

**Reason for Tech Choices**: The combination of **React** and **Vite** ensures fast builds and a smooth development workflow. **Tailwind CSS** accelerates the styling process, while the native **Fetch API** keeps the project lightweight. The **Context API** was chosen as a simple, built-in solution for state management, which is sufficient for this application's needs.

-----

### **Setup and Local Run**

**1. Clone the repository and install dependencies:**

```bash
git clone <frontend-repo-url>
cd task-manager-frontend
npm install
```

**2. Configure environment variables:**
Create a `.env` file in the root directory:

```
VITE_API_URL=http://localhost:3000
```

**3. Run the application:**

```bash
npm run dev
```

The application will be accessible at `http://localhost:5173`.

-----

### **Project Structure**

The project follows a standard structure for React applications:

```
task-manager-frontend/
├── public/                # Stores static assets (e.g., images)
├── src/
│   ├── components/        # Reusable UI components (e.g., Auth forms, Task list)
│   ├── contexts/          # State management logic (AuthContext)
│   ├── services/          # Handles API calls
│   ├── App.jsx            # The root component of the application
│   ├── main.jsx           # Application's entry point
│   └── index.css          # Global styles
└── vite.config.js         # Configuration for Vite
```

-----

### **Key Features**

  * **Secure Authentication**: Includes robust user signup and login with persistent sessions.
  * **Task Management**: Users can create, edit, delete, and mark tasks as complete.
  * **Search and Filter**: Functionality to easily find and sort tasks.
  * **Protected Routes**: Ensures that only authenticated users can access specific parts of the application.
  * **Responsive Design**: The interface is fully responsive, adapting to various screen sizes using Tailwind CSS.
  * **User Experience**: Features loading states and comprehensive error handling for a smooth user experience.

-----

### **Development Insights**

**Time Spent:** Approximately 10–12 hours on the frontend.

**Trade-offs Made:**

  * **State Management:** **Context API** was used for its simplicity, which is ideal for an application of this size. For larger, more complex applications, a library like Redux might be a better choice.
  * **HTTP Library:** The native **Fetch API** was preferred over **Axios** to keep the project's dependency count low.
  * **Features:** Core user experience features (authentication and task CRUD) were prioritized over more advanced functionalities like drag-and-drop task sorting or offline synchronization.
  * **Styling:** While **Tailwind CSS** allowed for rapid styling, a component library could be considered in the future to establish a more consistent design system.