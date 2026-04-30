import './config/env';

import { ENV } from './config/env';
import app from './app';
import { startCron } from './scheduler/cron';
import './queue/worker';

app.listen(ENV.PORT, () => {
  console.log(`Server running on port ${ENV.PORT}`);
  startCron();
});
