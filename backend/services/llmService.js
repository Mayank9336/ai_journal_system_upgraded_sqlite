
const fetch = require("node-fetch");

async function analyzeEmotion(text){
  const response = await fetch("https://api.openai.com/v1/chat/completions",{
    method:"POST",
    headers:{
      "Content-Type":"application/json",
      "Authorization":`Bearer ${process.env.OPENAI_API_KEY}`
    },
    body:JSON.stringify({
      model:"gpt-4o-mini",
      messages:[
        {role:"system",content:"Return JSON with emotion, keywords array, summary."},
        {role:"user",content:text}
      ]
    })
  });

  const data = await response.json();

  try{
    return JSON.parse(data.choices[0].message.content);
  }catch{
    return {emotion:"unknown",keywords:[],summary:"Parsing failed"};
  }
}

module.exports = analyzeEmotion;
