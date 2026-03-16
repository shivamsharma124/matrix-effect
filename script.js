let h1=document.querySelector('h1')
let text=h1.innerText;
let iteration=0;
let character="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

function randomtext()
{
    const str=text.split("").map((char,index)=>{
        if(index<iteration)
        {
            return char;
        }
        return character.split("")[Math.floor(Math.random()*52)]
    
    }).join('');
        h1.innerText=str;
        iteration+=0.25;
}

h1.addEventListener("mouseenter",function()
{
    setInterval(randomtext,100)

})

