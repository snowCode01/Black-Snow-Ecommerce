const mongoose = require('mongoose');

const uri = 'mongodb://youssefgamer4d_db_user:VRBs3URBtgIcMImM@ac-qpb8plm-shard-00-00.4r983ef.mongodb.net:27017,ac-qpb8plm-shard-00-01.4r983ef.mongodb.net:27017,ac-qpb8plm-shard-00-02.4r983ef.mongodb.net:27017/blacksnow?ssl=true&replicaSet=atlas-qpb8plm-shard-0&authSource=admin&retryWrites=true&w=majority';

mongoose.connect(uri)
  .then(() => {
    console.log('SUCCESS CONNECTION!');
    process.exit(0);
  })
  .catch(err => {
    console.error('ERROR: ', err.message);
    process.exit(1);
  });
