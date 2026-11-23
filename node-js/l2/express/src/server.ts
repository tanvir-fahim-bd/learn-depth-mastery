import express, {type Application, type Request, type Response}  from "express";
import {Pool} from "pg";
const app: Application = express()
const port = 5000

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({extended: true}));

const pool = new Pool({
    connectionString: process.env.DB_URL
})

console.log(pool);


app.get('/', (req: Request, res: Response) => {
//   res.send('Hello World2!')
    res.status(200).json({
        success: true,
        message: "All user data get successfully"
    })
})

app.post('/', (req: Request, res: Response) => {
    const {name, age, password} = req.body;    
    console.log(password);
    
    res.status(201).json({
        success: true,
        message: "User created successfully",
        data: {name, age}
    })
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})