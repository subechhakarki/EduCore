import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Send every /api request to the Express backend on port 8000.
    // The browser sees one origin (localhost:5173), so there is no CORS
    // problem and the login cookie is sent with every request.
    proxy: {
      '/api': 'http://localhost:8000',
      // Uploaded profile pictures
      '/uploads': 'http://localhost:8000',
    },
  },
})
