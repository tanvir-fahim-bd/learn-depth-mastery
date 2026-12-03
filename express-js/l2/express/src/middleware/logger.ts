import fs from "fs";
import type {NextFunction, Request, Response} from "express";

const logger = (req: Request, res: Response, next: NextFunction) => {
  const log = `Method: ${req.method} | Time: ${Date.now()} | URL: ${req.url} \n`;
  
  fs.appendFileSync('logger.txt', log, (err) => {
    if (err) {
      console.error('Error writing to log file', err);
    }
  });

  next();
}

export default logger;