require('dotenv').config();
const axios = require('axios');

// Variables de entorno
const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN;
const WHATSAPP_PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;
const PHONE_TO_SEND = process.env.PHONE_TO_SEND;

const sendTemplateMessage = async (phoneToSend) => {
  const response = await axios({
    url: `https://graph.facebook.com/v25.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`,
    method: "POST",
    headers: {
      "Authorization": `Bearer ${WHATSAPP_TOKEN}`,
      "Content-Type": "application/json"
    },
    data: JSON.stringify({
      messaging_product: "whatsapp",
      to: phoneToSend,
      type: "template",
      template: {
        name: "jaspers_market_order_confirmation_v1",
        language: {
          code: "en_US"
        },
        components: [{
          type: "body",
          parameters: [{ "type": "text", "text": "John Doe" }, { "type": "text", "text": "123456" }, { "type": "text", "text": "Dec 2, 2026" }]
        }]
      }
    })
  })

  console.log(response.data);
}

sendTemplateMessage(PHONE_TO_SEND);