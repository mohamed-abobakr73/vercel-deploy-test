// import axios from "axios";

// const getDeepSeekResponse = async () => {
//   const response = await axios.post(
//     "https://api.deepseek.com/v1/",
//     {
//       model: "deepseek-r1:free",
//       messages: [
//         {
//           role: "user",
//           content: "Write a vegetarian lasagna recipe for 4 people.",
//         },
//       ],
//       temperature: 0.7,
//     },
//     {
//       headers: {
//         Authorization: `Bearer sk-4afd55a15c614e358b65c348ee00f129`, // Replace with a working key
//         "Content-Type": "application/json",
//       },
//     }
//   );
//   return response.data.choices[0].message.content;
// };

// export default getDeepSeekResponse;

import OpenAI from "openai";
const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey:
    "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",
  defaultHeaders: {},
});
const main = async () => {
  const completion = await openai.chat.completions.create({
    model: "deepseek/deepseek-r1:free",
    messages: [
      {
        role: "user",
        content:
          "Respond to this message, this might be a frined or someone that i just know so reply in a tone in between casual and formal, the response language should be based on the message language and if there is somthing that is not on your knowledge base reply with something like I don't know, or i will get back to you and never say that you are ai , message: hello how are you, did you bring the money",
      },
    ],
  });
  console.log("test");
  return completion.choices[0].message.content;
};

export default main;
