import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import sequelize from './config/database.js';
import './models/User.js';
import './models/Product.js';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/auth', authRoutes);
app.use('/products', productRoutes);

// Function to connect and sync DB with retries
const startServer = async () => {
  let authenticated = false;
  let retries = 5;

  while (!authenticated && retries > 0) {
    try {
      await sequelize.authenticate();
      await sequelize.sync({ alter: true });
      console.log('Database synchronized');
      authenticated = true;
    } catch (error) {
      retries -= 1;
      console.error(`Unable to connect to the database. Retries left: ${retries}`);
      if (retries === 0) {
        console.error('Max retries reached. Exiting...');
        process.exit(1);
      }
      // Wait for 5 seconds before retrying
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
  }

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();

app.get('/', (req, res) => {
  res.json({ message: 'Bem Vindo a API' });
});

export default app;
