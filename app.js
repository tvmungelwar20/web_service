const express = require('express');
const app = express();
const port = 8081;
app.get('/', (req, res) => res.send('Hello from Microservice!'));
app.listen(port, () => console.log(`App listening on port ${port}!`));
