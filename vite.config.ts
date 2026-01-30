import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // Using (process as any).cwd() to bypass potential type definition issues where Process interface is missing cwd.
  const env = loadEnv(mode, (process as any).cwd(), '')

  return {
    plugins: [react()],
    define: {
      // Define the process.env object with specific keys to support libraries expecting them
      'process.env': {
        API_KEY: env.API_KEY,
        SUPABASE_URL: env.SUPABASE_URL,
        SUPABASE_KEY: env.SUPABASE_KEY,
        NODE_ENV: process.env.NODE_ENV || 'development'
      }
    }
  }
})