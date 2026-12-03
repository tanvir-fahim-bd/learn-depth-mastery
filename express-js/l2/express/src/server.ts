import configurations from './config/index';
import app from './app'
import {initDB, pool} from './db';

const port = configurations.port;
const main = async() => {
    initDB();
    
    app.listen(port, () => {
        console.log(`Example app listening on port ${port}`)
    })
}

main();