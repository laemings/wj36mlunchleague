import { initializeApp } from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js"

import {
getFirestore,
collection,
addDoc,
getDocs
}
from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js"

const firebaseConfig = {

apiKey:"AIzaSyAEaEo438hIV8qJ4utKUdw34xNikUPCJ-o",
authDomain:"wonju36lunchleague.firebaseapp.com",
projectId:"wonju36lunchleague"

}

const app = initializeApp(firebaseConfig)

const db = getFirestore(app)

window.login=function(){

let pass=document.getElementById("password").value

if(pass==="laemings111!"){

document.getElementById("adminPanel").style.display="block"

}else{

alert("비밀번호 틀림")

}

}

window.addMatch=async function(){

let teamA=document.getElementById("teamA").value
let teamB=document.getElementById("teamB").value

let scoreA=parseInt(document.getElementById("scoreA").value)
let scoreB=parseInt(document.getElementById("scoreB").value)

let scorer=document.getElementById("scorer").value
let assist=document.getElementById("assist").value

await addDoc(collection(db,"matches"),{

teamA,
teamB,
scoreA,
scoreB,
scorer,
assist

})

alert("경기 저장 완료")

}

async function loadMatches(){

let querySnapshot=await getDocs(collection(db,"matches"))

let html=""

querySnapshot.forEach(doc=>{

let m=doc.data()

html+=`
<div>
${m.teamA} ${m.scoreA} : ${m.scoreB} ${m.teamB}
<br>
득점 : ${m.scorer}
<br>
어시스트 : ${m.assist}
</div>
<hr>
`

})

if(document.getElementById("matchList")){

document.getElementById("matchList").innerHTML=html

}

}

loadMatches()