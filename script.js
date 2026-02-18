
let bgm = document.getElementById("bgm")

let click = document.getElementById("clickSound")

let unlock = document.getElementById("unlockSound")

bgm.volume = 0.3

bgm.play()



function sound(){

click.play()

}



function openStory(){

sound()

document.getElementById("content").innerHTML=`

<h2>STORY</h2>

<p>

Night arrives silently.In a moment everything changes.People often travel far.The path becomes hollow suddenly.We kept moving toward a distant place.Every sound fades into the silent night.Some memories remain with us beyond young dreams.The truth waits for those who listen and act.A quiet voice calls from deep within your Inside.The answer hides where nobody ever thinks to look now.Sometimes the smallest detail reveals everything in the silent dark deep.Only patience allows hidden meanings to slowly rise and return within reality.In the end every secret finds its true form waiting here inside identity.

</p>

`

}



function openClue(){

sound()

document.getElementById("content").innerHTML=`

<h2>CLUE</h2>

<p>

I am first in line,
but never the leader.
I show the way,
when numbers follow order.
I live inside the sentence,
not at the door,
not at the end,
but exactly where my number tells me.

</p>

`

}



function startGame(){

sound()

document.getElementById("content").innerHTML=`

<h2>QUESTION</h2>


<p>
SOAL 1:
Jika 3x - 5 = -2, maka berapakah nilai x ...
</p>
<input id="q1">


<p>
SOAL 2:
Jumlah dua bilangan adalah 65. Jika salah satu bilangan adalah 28, maka bilangan lainnya adalah ...
</p>
<input id="q2">


<p>
SOAL 3:
Sebuah persegi panjang memiliki panjang 7 cm dan lebar 4 cm. Berapakah luasnya?
</p>
<input id="q3">


<p>
SOAL 4:
Harga sebuah buku Rp61.000 mendapat diskon 10%. Berapakah harga buku setelah diskon (dalam ribuan rupiah)?
</p>
<input id="q4">


<p>
SOAL 5:
Hasil dari 9.500 - 210 adalah...
</p>
<input id="q5">


<p>
SOAL 6:
Hasil dari 1.000 - 5 adalah...
</p>
<input id="q6">


<button onclick="checkAnswer()">SUBMIT</button>

<div id="result"></div>

`

}



function checkAnswer(){

sound()

let a1=document.getElementById("q1").value
let a2=document.getElementById("q2").value
let a3=document.getElementById("q3").value
let a4=document.getElementById("q4").value
let a5=document.getElementById("q5").value
let a6=document.getElementById("q6").value



// JAWABAN BENAR

let j1="1"
let j2="37"
let j3="28"
let j4="54,9"
let j5="9.290"
let j6="995"



if(

a1==j1 &&
a2==j2 &&
a3==j3 &&
a4==j4 &&
a5==j5 &&
a6==j6

){

document.getElementById("content").innerHTML=`

<h2>KODE TERUNGKAP</h2>

<div class="answerRow">

<div>${j1}</div>
<div>${j2}</div>
<div>${j3}</div>
<div>${j4}</div>
<div>${j5}</div>
<div>${j6}</div>

</div>

<button class="okButton" onclick="goWA()">
OK
</button>

`

}

else{

document.getElementById("result").innerHTML=

"<h2>JAWABAN SALAH</h2>"

}

}



function goWA(){

window.location.href=

"https://wa.me/628116502810?text=Aku%20sudah%20memecahkan%20kasus"

}
