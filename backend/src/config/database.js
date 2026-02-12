const mongoose = require('mongoose')

function ConnectDB(){
    mongoose.connect(process.env.MONGODB)
    .then(()=>{
        console.log(`MONGODB Connected successfully`);
    })
    .catch(err => {
        console.log(`MONGODB Connection failed`);
        process.exit(1)
    })
}

module.exports = ConnectDB;