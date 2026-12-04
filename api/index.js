// api/index.js
import { handle } from '@hono/node-server/vercel'
import { createApp } from '../server/app.js'

const app = await createApp()

export default handle(app)
