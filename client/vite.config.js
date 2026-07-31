// "4"Vite is a sort of "build tool" 
// that helps developers create web applications. It provides a fast development environment and optimized 
// production builds for modern web applications. Vite is designed to be easy to use and configure, 
// and it supports a wide range of front-end frameworks and libraries, including React, Vue, and Svelte. 
// In this configuration file, we are using the React plugin to enable React support in Vite, and 
// the Tailwind CSS plugin to enable Tailwind CSS support in Vite. We are also configuring the development server to proxy API requests to the backend server running on localhost:4000. This allows us to make API requests from the client-side application without running into cross-origin issues.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({ // Export the Vite configuration
  plugins: [  // Add plugins to the Vite configuration
    react(), // Add the React plugin to enable React support in Vite
    tailwindcss(), // Add the Tailwind CSS plugin to enable Tailwind CSS support in Vite
  ],
server: { // Configure the development server
    proxy: { // Proxy API requests to the backend server
      '/api': { // Proxy API requests to the backend server
        target: 'http://localhost:4000', // Proxy API requests to the backend server running on localhost:4000
        changeOrigin: true, // Change the origin of the request to match the target server
        secure: false, // Allow insecure connections (not recommended for production)
      },
    },
  },  
  
})
