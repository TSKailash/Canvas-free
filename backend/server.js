require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');

const app = express();
app.use(express.json());


const cors = require('cors');

app.use(cors({
  origin: 'http://localhost:5173', // frontend origin
  credentials: true                // allow cookies/session
}));


app.use(
    session({
      secret: process.env.SESSION_SECRET || 'defaultSecretKey',
      resave: false,
      saveUninitialized: false,
      store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
      cookie: {
        maxAge: 1000* 60 * 60 * 24,
        sameSite: 'lax',  // fix: allow cross-origin cookie
        secure: false     // fix: set to true only with HTTPS
    },
  })
);

  app.set('trust proxy', 1);

app.get('/session-check', (req, res) => {
  if (req.session.user) {
    res.json({ loggedIn: true, user: req.session.user });
  } else {
    res.json({ loggedIn: false });
  }
});

const authRoutes = require('./routes/AuthRoutes');
app.use('/auth', authRoutes);


mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(3000, () => {
      console.log(`Server running on port 3000`);
    });
  })
  .catch(err => console.error(err));
