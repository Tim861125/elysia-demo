import { Elysia, t } from "elysia";
import { swagger } from '@elysiajs/swagger'
import { note } from './note'
import { user } from './user'

class Logger {
  log(message: string) {
    console.log(`[LOG]: ${message}`);
  }
}

const app = new Elysia({})
    .get('/', ({ path }) => path )
    .get("/hello", "hello, user!")
    .decorate({
      logger: new Logger(),
      requestTime: () => Date.now()
    })
    .get('/date', ({ logger, requestTime }) => {
      logger.log('Request received');
      return `Current time: ${requestTime()}`;
    })
    .use(note)
    .use(user)
    .use(swagger({provider: 'swagger-ui'})) // http://localhost:3000/swagger
    .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
