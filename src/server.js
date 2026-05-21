require('dotenv').config();

const app = require('./app');

const connectDB =
require('./config/database');


// CONNECT DATABASE
connectDB();


// START SERVER
const PORT =
process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(
        `Server running on port ${PORT}`
    );

});
