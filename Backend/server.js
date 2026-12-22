const mongoose = require('mongoose');
const dotenv = require('dotenc');
dotenv.config({ path: './config.env' });

const app = require('./app');

const db = process.env.DATABASE.replace('<PASSWORD>',
    process.env.DATABASE_PASSWORD
);

mongoose.connect(db, {
    useNewUrlParser: true,
    useCreateIndex: true,
    useFindAndModify: false,
    useUnifiedTopology: true
}).then(() => console.log('DB connection  established successfully'));


const port = process.env.PORT || 8000;

app.listen(port , () => {
    console.log(`App is running on port ${port}`);
});