import dotenv from 'dotenv';
dotenv.config({ quiet: true });

export const CONFIG = {
  port: process.env.PORT || 8075,
  genAiKey: process.env.GOOGLE_API_KEY,
  dbUrl: process.env.DB_URL,
  jwtSecret: process.env.JWT_SECRET,
  nodeEnv: process.env.NODE_ENV || 'production',
};
