
const express = require("express");
const router = express.Router();
const db = require("../db/db");
const analyzeEmotion = require("../services/llmService");
const crypto = require("crypto");

const cache = {};

router.post("/", (req,res)=>{
  const {userId, ambience, text} = req.body;
  const createdAt = new Date().toISOString();

  db.run(
    "INSERT INTO journals (userId, ambience, text, createdAt) VALUES (?,?,?,?)",
    [userId, ambience, text, createdAt],
    function(err){
      if(err) return res.status(500).json(err);
      res.json({id:this.lastID});
    }
  );
});

router.get("/:userId",(req,res)=>{
  db.all("SELECT * FROM journals WHERE userId=? ORDER BY createdAt DESC",
  [req.params.userId],(err,rows)=>{
    if(err) return res.status(500).json(err);
    res.json(rows);
  });
});

router.post("/analyze", async (req,res)=>{
  const {text} = req.body;
  const hash = crypto.createHash("md5").update(text).digest("hex");

  if(cache[hash]){
    return res.json({cached:true, result:cache[hash]});
  }

  const result = await analyzeEmotion(text);
  cache[hash] = result;
  res.json(result);
});

router.get("/insights/:userId",(req,res)=>{
  db.all("SELECT * FROM journals WHERE userId=?",[req.params.userId],(err,rows)=>{

    const totalEntries = rows.length;
    const emotions={};
    const ambience={};
    let keywords=[];

    rows.forEach(r=>{
      if(r.emotion) emotions[r.emotion]=(emotions[r.emotion]||0)+1;
      if(r.ambience) ambience[r.ambience]=(ambience[r.ambience]||0)+1;
      if(r.keywords) keywords=keywords.concat(JSON.parse(r.keywords||"[]"));
    });

    const topEmotion = Object.keys(emotions).sort((a,b)=>emotions[b]-emotions[a])[0];
    const mostUsedAmbience = Object.keys(ambience).sort((a,b)=>ambience[b]-ambience[a])[0];

    res.json({
      totalEntries,
      topEmotion,
      mostUsedAmbience,
      recentKeywords: keywords.slice(-5)
    });

  });
});

module.exports = router;
