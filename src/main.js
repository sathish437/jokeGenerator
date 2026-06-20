import './style.css'

let generate=document.getElementById("generate")
let joke=document.getElementById("joke")
async function generateBtn() {
  joke.innerHTML = 'Loading data...<br/>Please wait while data is loading.'
  try{
    let jokes=await fetch('https://jokegenerator-2-cxfm.onrender.com/jokes')
    if (!jokes.ok) {
      throw new Error(`HTTP error! status: ${jokes.status}`)
    }
    let res=await jokes.json()
    joke.innerHTML = 'Joke For You'
    gntJoke(res)
  }catch(err){
    console.log('error found',err)
    joke.innerHTML = 'Error loading data. Please try again.'
  }
}
function gntJoke(res){
  let punchLine=Object.values(res)
  clicks(punchLine)
}
function clicks(punchLine){
  generate.addEventListener('click',()=>{
    let i=Math.floor(Math.random()*punchLine.length)
    let br=`<br/>`
    while(i<punchLine.length){
      joke.innerHTML=punchLine[`${i}`].setup
      joke.innerHTML+=br
      joke.innerHTML+=punchLine[`${i}`].punch
      break
    }
  })
}

generateBtn()
// npm install -g json-server
//  json-server --watch db.json --port 3000