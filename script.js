let image = document.getElementById('coinimg');
let startbutton = document.getElementById('startbutton');
let b1 = document.getElementById('b1');
let b2 = document.getElementById('b2');
let result = document.getElementById('score');
let coinsound = document.getElementById('coinsound')
let correctsound = document.getElementById('correctsound')
let wrongsound = document.getElementById('wrongsound')

let choice = null;
let score = 0; 

image.src = 'coin_PNG36871.png';

b1.disabled = true;
b2.disabled = true;

startbutton.addEventListener('click', start);

function start() {
    coinsound.play();
    result.innerText =''
    startbutton.disabled = true;
    image.style.transition ='0.2s';
    image.style.transform =  'rotateY(0deg)';
    image.src = 'coin_PNG36871.png';
    let x = 1;
    let i = setInterval(function (){
        image.style.transform =  `rotateY(${x * 180}deg)`;
        x++;
    }, 200); 

setTimeout(function(){
        clearInterval(i);
        b1.disabled = false;
        b2.disabled = false;
},2000);


}
  
b1.addEventListener('click', ()=> makeechiec('king'));
b2.addEventListener('click', ()=> makeechiec('tails'));

function makeechiec(x){
b1.disabled = true;
b2.disabled = true;

let answar = Math.random() < 0.5 ? 'king':'tails';
if(answar == 'king'){
  image.src = 'images.jpeg';
}else{
  image.src = 'egypt-1-pound-2021.jpg';
}

if(x == answar){
  result.innerText = 'you won';
  result.style.color = 'green';
  correctsound.play()
} else {
 result.innerText = `you lost the correct choice is ${answar}`;
result.style.color = 'red';
wrongsound.play()
}
startbutton.disabled = false;

}