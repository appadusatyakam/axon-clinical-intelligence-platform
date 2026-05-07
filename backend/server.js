import app from './app.js';
import { env } from './src/config/env.js';

app.listen(env.port, () => {
  console.log(`AXON backend running on port ${env.port}`);
});
