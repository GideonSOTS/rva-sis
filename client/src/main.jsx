// This is the entry point of the React application. 
// It sets up the rendering of the main App component into the HTML document.
// First, it imports the necessary libraries and components, 
// including React, ReactDOM, the main App component, and global CSS styles. 
// To be able to render the React application, it uses ReactDOM to create a 
// root element in the HTML document with the ID 'root'. Then it renders, 
// i.e., mounts the App component inside the root element. The React.StrictMode 
// wrapper is used to enable additional checks and warnings for potential problems in 
// the application during development.

// import React from 'react'; // Import React library
// import ReactDOM from 'react-dom/client'; // Import ReactDOM for rendering the app
// import App from './App.jsx'; // Import the main App component
// import './index.css'; // Import global CSS styles

// // Render the App component into the root element of the HTML document
// // You can write any nonesense here and it appears
// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );

import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App.jsx";

import {
    AuthProvider,
} from "./context/AuthContext.jsx";

import "./index.css";

ReactDOM.createRoot(
    document.getElementById("root")
).render(
    <React.StrictMode>
        <AuthProvider>
            <App />
        </AuthProvider>
    </React.StrictMode>
);
