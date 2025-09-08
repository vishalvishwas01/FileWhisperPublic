const { router: FileRouter } = require('./Routes/FileRouter');
const ChatRouter = require('./Routes/ChatRouter');
const AuthRouter = require('./Routes/AuthRouter');
const bodyParser = require('body-parser');
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

const app = express();
dotenv.config();
require('./Models/db');


const PORT = process.env.PORT;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use(bodyParser.json());

app.use(express.json())
app.use(cors());


app.use('/auth', AuthRouter);
app.use('/file', FileRouter);
app.use('/', ChatRouter);


app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});