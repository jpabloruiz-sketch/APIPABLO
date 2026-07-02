require('dotenv').config();
const mongoose = require('mongoose');

const URI = 'mongodb+srv://pabloruiz0725_db_user:QW5ptUwmxyWQ3E4X@clusteradso.omoftpn.mongodb.net/';
mongoose.connect(URI)


module.exports= mongoose;