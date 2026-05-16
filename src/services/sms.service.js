const sendSMS = async (phone, message) => {

    try {

        // SIMULATION / PRODUCTION READY STRUCTURE
        // You can replace this with Twilio or local SMS API

        console.log("📲 Sending SMS to:", phone);
        console.log("Message:", message);

        // Example for real provider (Twilio style)
        /*
        const client = require('twilio')(SID, TOKEN);

        await client.messages.create({
            body: message,
            from: process.env.SMS_NUMBER,
            to: phone
        });
        */

        return true;

    } catch (error) {

        console.log("SMS error:", error.message);

        return false;

    }

};

module.exports = sendSMS;