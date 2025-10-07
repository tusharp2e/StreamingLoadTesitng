// fix this
const axios = require('axios');
const https = require("https");

const logger = require('../lib/logger.js');
  const agent = new https.Agent({
    rejectUnauthorized: false,
  });

// Function to send the cURL request
async function sendTransactionRequest(body) {
    try {
        console.log(`sending tx`);
        const response = await axios.post(
            'http://143.110.186.152:3001/transactions',
            body,
            {
                headers: { 'Content-Type': 'application/json' },
                httpsAgent: agent
            },
        );

        console.log('Request sent successfully:', response.data);
        logger.info(`tx sent ${response.data.transaction}`);
    } catch (error) {
        console.error('Error sending request:', error.message);
    }
}

// Function to run the request periodically
async function runPeriodicRequest(body, time) {
    // Randomly pick between 2 and 3 minutes interval (in milliseconds)
    // const randomInterval = Math.floor(Math.random() * 60) * 1000 + 120000; // 120000 to 180000 ms (2 to 3 minutes)
    const randomInterval = time;
    console.log(`Next request will be sent in: ${randomInterval / 1000} seconds`);

    // Run the request initially
    await sendTransactionRequest(body);

    // Run the request periodically (with the random interval)
    setInterval(async () => {
        await sendTransactionRequest(body);
    }, randomInterval);
}

module.exports = { runPeriodicRequest };