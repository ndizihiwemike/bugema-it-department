// security.js
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const xss = require('xss-clean');

// Apply security middleware
app.use(helmet());
app.use(xss());

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api', limiter);

// CORS configuration
app.use(cors({
    origin: ['http://localhost:3000', 'https://it.bugemauniv.ac.ug'],
    credentials: true
}));

// Input validation
const validateInput = (req, res, next) => {
    // Sanitize all inputs
    for (let key in req.body) {
        if (typeof req.body[key] === 'string') {
            req.body[key] = req.body[key].trim();
            req.body[key] = req.body[key].replace(/<[^>]*>?/gm, '');
        }
    }
    next();
};
app.use(validateInput);