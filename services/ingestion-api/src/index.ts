import express from 'express';
import bodyParser from 'body-parser';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());

// Routes
app.post('/api/transactions', (req, res) => {
    const transactionData = req.body;

    // Validate and process transaction data
    if (!transactionData || !transactionData.amount || !transactionData.date) {
        return res.status(400).json({ error: 'Invalid transaction data' });
    }

    // Here you would typically save the transaction to the database
    // For now, we'll just respond with a success message
    res.status(201).json({ message: 'Transaction received', data: transactionData });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Ingestion API is running on http://localhost:${PORT}`);
});