require('dotenv').config();
const axios = require('axios');

// Variables de entorno
const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN;
const WHATSAPP_PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;
const PHONE_TO_SEND = process.env.PHONE_TO_SEND;
const TEMPLATE_NAME = process.env.TEMPLATE_NAME;

function generateCode(length = 6) {
  const chars = '123456789'; // Excludes 0, O, 1, I
  const randomValues = new Uint32Array(length);
  crypto.getRandomValues(randomValues);

  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars[randomValues[i] % chars.length];
  }
  return result;
}

const sendTemplateOTPMessage = async (phoneToSend, otpCode) => {
  const response = await axios.post(
    `https://graph.facebook.com/v25.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`,
    {
      messaging_product: "whatsapp",
      to: phoneToSend,
      type: "template",
      template: {
        name: TEMPLATE_NAME,
        language: {
          code: "ar",
        },
        components: [
          {
            type: "body",
            parameters: [
              {
                type: "text",
                text: String(otpCode),
              },
            ],
          },
          {
            type: "button",
            sub_type: "url",
            index: "0",
            parameters: [
              {
                type: "text",
                text: String(otpCode),
              },
            ],
          },
        ],
      },
    },
    {
      headers: {
        Authorization: `Bearer ${WHATSAPP_TOKEN}`,
        "Content-Type": "application/json",
      },
    }
  );

  console.log(response.data);
  return response.data;
};

sendTemplateOTPMessage(PHONE_TO_SEND, generateCode());