import express from 'express';
import type {Request, Response} from 'express';
import cors from "cors";

const app = express();
const port = 3000;

app.use(cors());

app.get('/ping', (req: Request, res: Response) => {
  res.send('Pong!');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});