import pg = require("pg");
import configurations from '../config/index';


export const pool = new pg.Pool({
    // connectionString: "postgresql://neondb_owner:npg_iq7rb9xPlIKB@ep-mute-sea-biw6a9du-pooler.c-5.ap-southeast-1.aws.neon.tech/neondb?sslmode=false&channel_binding=require",
    connectionString: configurations.connection_string,
})

export const initDB = async () => {
    try{
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
                id SERIAL PRIMARY KEY,
                name VARCHAR(255),
                email VARCHAR(255) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                age INT,
                role VARCHAR(255) default 'user',
                is_Active BOOLEAN DEFAULT true,
                created_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW()
            )
        `)
       
        await pool.query(`
            CREATE TABLE IF NOT EXISTS profiles(
                id SERIAL PRIMARY KEY,
                user_id INT UNIQUE REFERENCES users(id) ON DELETE CASCADE,
                bio TEXT,
                address TEXT,
                phone VARCHAR(255),
                gender VARCHAR(255),
                created_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW()
            )
        `)
        console.log('db connected');        
    }catch(error){
        console.log(error);        
    }
}