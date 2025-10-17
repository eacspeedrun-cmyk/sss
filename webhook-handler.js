// HoodPay.io Webhook Handler
// This file should be deployed to your server to handle webhook events

const crypto = require('crypto');

// Your webhook secret from HoodPay.io dashboard
const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET || 'YOUR_WEBHOOK_SECRET_HERE';

// Verify webhook signature
function verifyWebhookSignature(payload, signature, secret) {
    const expectedSignature = crypto
        .createHmac('sha256', secret)
        .update(payload, 'utf8')
        .digest('hex');
    
    return crypto.timingSafeEqual(
        Buffer.from(signature, 'hex'),
        Buffer.from(expectedSignature, 'hex')
    );
}

// Handle HoodPay.io webhook events
function handleHoodPayWebhook(req, res) {
    const signature = req.headers['x-hoodpay-signature'];
    const payload = JSON.stringify(req.body);
    
    // Verify the webhook signature
    if (!verifyWebhookSignature(payload, signature, WEBHOOK_SECRET)) {
        console.log('Invalid webhook signature');
        return res.status(400).send('Invalid signature');
    }
    
    const event = req.body;
    
    console.log('Received HoodPay webhook:', event.type);
    
    switch (event.type) {
        case 'payment:completed':
            handlePaymentCompleted(event.data);
            break;
        case 'payment:cancelled':
            handlePaymentCancelled(event.data);
            break;
        case 'payment:expired':
            handlePaymentExpired(event.data);
            break;
        case 'payment:method_selected':
            handlePaymentMethodSelected(event.data);
            break;
        default:
            console.log('Unknown event type:', event.type);
    }
    
    res.status(200).send('OK');
}

// Handle successful payment
function handlePaymentCompleted(paymentData) {
    console.log('Payment completed:', paymentData);
    
    // Here you would typically:
    // 1. Verify the payment in your database
    // 2. Mark the key as used
    // 3. Send confirmation email to customer
    // 4. Update stock counts
    
    // For now, we'll just log it
    console.log('Payment ID:', paymentData.id);
    console.log('Amount:', paymentData.amount);
    console.log('Currency:', paymentData.currency);
    console.log('Customer Email:', paymentData.customer_email);
}

// Handle cancelled payment
function handlePaymentCancelled(paymentData) {
    console.log('Payment cancelled:', paymentData);
    // Handle cancellation logic here
}

// Handle expired payment
function handlePaymentExpired(paymentData) {
    console.log('Payment expired:', paymentData);
    // Handle expiration logic here
}

// Handle payment method selection
function handlePaymentMethodSelected(paymentData) {
    console.log('Payment method selected:', paymentData);
    // Handle method selection logic here
}

module.exports = {
    handleHoodPayWebhook,
    verifyWebhookSignature
};
