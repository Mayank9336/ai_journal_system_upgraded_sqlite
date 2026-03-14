
import React,{useState,useEffect} from "react";
import axios from "axios";

function App(){

const [text,setText]=useState("");
const [entries,setEntries]=useState([]);
const userId="123";

const load=async()=>{
const res=await axios.get(`http://localhost:5000/api/journal/${userId}`);
setEntries(res.data);
}

useEffect(()=>{load()},[])

const submit=async()=>{
await axios.post("http://localhost:5000/api/journal",{
userId,ambience:"forest",text
})
setText("")
load()
}

const analyze=async()=>{
const res=await axios.post("http://localhost:5000/api/journal/analyze",{text})
alert(JSON.stringify(res.data,null,2))
}

return(
<div style={{padding:40}}>

<h1>AI Journal</h1>

<textarea value={text} onChange={e=>setText(e.target.value)} rows="5" cols="50"/>

<br/><br/>

<button onClick={submit}>Save</button>
<button onClick={analyze}>Analyze</button>

<h2>Entries</h2>

{entries.map(e=>(
<div key={e.id} style={{border:"1px solid #ccc",padding:10,margin:10}}>
<p>{e.text}</p>
</div>
))}

</div>
)
}

export default App
