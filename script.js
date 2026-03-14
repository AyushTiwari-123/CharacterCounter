const input = document.getElementById("char");
const counter = document.getElementById("counter");
const words = document.getElementById("word")
// const btn = document.getElementById("btn")
const count = (e)=>{
    const text = e.target.value.trim();
    const word = text.split(/\s+/);
    console.log(word);
    
    console.log(word.length);
    
    counter.innerText = `The length of the string is : ${text.length}`;
    words.innerText = `The length of the word is : ${word.length}`;
    
}
input.addEventListener("input",count)