import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import {
  handleEmailApiRequest,
  isBrevoConfigured,
  loadProjectEnv,
} from './server/brevoMailer.mjs'

function brevoEmailApiPlugin(): Plugin {
  const attachMiddleware = (middlewares: {
    use: (
      path: string,
      handler: (req: unknown, res: unknown) => Promise<void>
    ) => void
  }) => {
    loadProjectEnv()
    if (!isBrevoConfigured()) {
      console.warn(
        '[GrowthAxis Email] BREVO_API_KEY is not set in .env — configure it to enable live Brevo email delivery.'
      )
    }
    middlewares.use('/api/send-email', async (req, res) => {
      await handleEmailApiRequest(req, res)
    })
  }

  return {
    name: 'growthaxis-brevo-api',
    configureServer(server) {
      attachMiddleware(server.middlewares)
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), brevoEmailApiPlugin()],
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
})
