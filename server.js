import express from "express";
import cors from "cors";
import connectDB from "./config.js";
import { requestLogger, errorLogger } from "./middleware/logger.js";
import authRouter from "./routes/auth.js";
import templatesRouter from "./routes/templates.js";
import templateResponsesRouter from "./routes/templateResponses.js";
import riskMatrixResultsRouter from "./routes/riskMatrixResults.js";
import questionnaireRouter from "./routes/questionnaire.js";

import session from "express-session";
import passport from "passport";
import googleAuthRoutes from './middleware/googleauth.js';
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(requestLogger);

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    httpOnly: true,
  }
}));

app.use(passport.initialize());
app.use(passport.session());

app.use('/', googleAuthRoutes);
// Routes
app.use('/auth', authRouter);
app.use('/templates', templatesRouter);
app.use('/template-responses', templateResponsesRouter);
app.use('/risk-matrix-results', riskMatrixResultsRouter);
app.use('/questionnaire', questionnaireRouter);

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Governance AI Backend API', status: 'running' });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Error handling middleware (should be last)
app.use(errorLogger);