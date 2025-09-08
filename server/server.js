require('dotenv').config();
const app = require('./src/app');
const { connectDB } = require('./src/db/db');

const PORT = 3000;


connectDB()
  .then(() => {
    console.log('Database connected successfully');

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to the database:', err);
    process.exit(1);
  });
