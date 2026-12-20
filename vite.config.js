import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' works for both jhsapio.github.io and jhsapio.github.io/portfolio
export default defineConfig({
  plugins: [react()],
  base: './'
})
