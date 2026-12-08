import {classnursery} from './data/classnursery.js';
import {classlkg} from './data/classlkg.js';
import {classukg} from './data/classukg.js';

import {classi} from './data/classi.js';
import {classii} from './data/classii.js'
import {classiii} from './data/classiii.js';
import { classiv } from './data/classiv.js';
import { classv } from './data/classv.js';
import {classvi} from'./data/classvi.js';
import {classix} from './data/classix.js';
import {classx} from './data/classx.js';

// for principal message by teachers 
const codemgs=["a","b","c","d","e","f"];
const randomnumber=Math.floor(Math.random()*6);
const code=codemgs[randomnumber];
const d = new Date();
const resultd= d.toDateString();











// import { info } from './info.js';


const pass='vsa';

//teacher info
const searchteacher=document.getElementById('searchteacher');

const passwordteacher=document.getElementById('passwordteacher');

// rakhifol value;
 
const rakhiname= document.getElementById("rakhiname");
const rakhiseebtn=document.getElementById("rakhisee");
const destiny= document.getElementById("destiny");

//to open page
const element = document.querySelector('.box');
const elementtwo=document.querySelector('.loginbox');
const elementhree=document.getElementById("elthree");
const verifybutton=document.getElementById('verify');
// const audio = document.getElementById('myAudio');
 //const start=document.getElementById("start");
 //const stop= document.getElementById("stop");
 //const restart= document.getElementById("restart");

verifybutton.addEventListener('click', function(){
    const enterv=passwordteacher.value.trim();
    const nam=searchteacher.value.trim();
    if(nam=='' ){
     return   alert('Apunar nam tu type korok..');
        
    } else if(enterv==''){
        return alert('Apunar Password tu diok')
    }
  //  console.log(nam)
if(enterv==pass){

const teachername=document.getElementById('teachername')

//alert("Let's relive our memories with Disha ma'am through music. Music end koribo stop button click koribo.")
element.classList.remove('main');
elementtwo.classList.add('new');
elementhree.style.display="none";
  new SakuraRain({ count: 120 });
teachername.textContent=`Welcome ${nam} 😊`;
//teachername.textContent=`Farewell Disha ma'am 😔😔`;
 // audio.currentTime=17;
//audio.play();


}else{
   alert('Invalid Password.')
}




})

// audio control buuton start
// start.addEventListener("click", function(){
    
//     audio.play();
// })

// stop.addEventListener("click", function(){
//     audio.pause();
// })

// restart.addEventListener("click", function(){
//     audio.currentTime=17;
//     audio.play();
// })


//audio control button end

// end


const searchInput = document.getElementById('searchInput');
const passwordInput = document.getElementById('password');
const searchButton = document.getElementById('searchButton');
const resultTable = document.getElementById('resultTable');
const anchor= document.getElementById('anchor');

function renderStudents(students) {
    resultTable.innerHTML = '';

    students.forEach(student => {
        const row = document.createElement('tr');
        row.className = 'student-row';
        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td><a style="text-decoration:none" href="tel:${student.phone}">${student.phone}</a></td>
            <td><a style="text-decoration:none" href="sms:${student.phone}?body=Dear Parents, 
${student.name} is absent today.Could you please let us know the reason for the absence?
  Thank You,
  Vivekananda Science Academy"> <i class="bi bi-chat-text"></i>  </a>
<td><a href="#" class="whatsapp-link"><i class="bi bi-whatsapp"></i></a></td>

        `;

        const whatsappLink = row.querySelector('.whatsapp-link');
        whatsappLink.addEventListener('click', (event) => {
            event.preventDefault();
            window.sendwhatsapp(student.phone, student.name,student.class);
        });

        resultTable.appendChild(row);
    });
}

searchButton.addEventListener('click', () => {
    const searchValue = Number(searchInput.value.trim());
    localStorage.setItem("cls",searchValue)
   // const passwordValue = passwordInput.value.trim();
//  if(passwordValue==''){
//      return alert("Apunar Password tu type korok.")
//  }
//      if (passwordValue !== 'vsa') {
//         return alert('Incorrect Password');       
//     }
if(searchValue==-1){
    alert("Tolot class Nursery students r details pabo..")
} else if(searchValue==-2){
    alert('Tolot class L.K.G students r details pabo..')
}else if(searchValue==-3){
    alert("Tolot class U.K.G students r details pabo..")
}else{
alert(`Tolot class ${searchValue} students r details pabo..`)
}

    localStorage.removeItem("name");
    informations.length=0;
if(searchValue==-1){
    renderStudents(classnursery)
}
    else if (searchValue === -2) {
        renderStudents(classlkg);
    } else if (searchValue === -3) {
        renderStudents(classukg);
    } else if(searchValue== 1){
        renderStudents(classi)
    }else if(searchValue==2){
        renderStudents(classii)
    }else if(searchValue==3){
        renderStudents(classiii)
    }else if(searchValue==4){
        renderStudents(classiv)
    }else if(searchValue==5){
        renderStudents(classv)
    }else if(searchValue==6){
        renderStudents(classvi)
    }else if(searchValue==9){
        renderStudents(classix)
    } else if(searchValue==10){
        renderStudents(classx)
    }
    
    
    else {
        alert('No data found');
    }
  
//     if(searchValue==-1){
//      anchor.setAttribute("href",`http://wa.me/?text=${code}[Class: Nursery]:Number of Absent students:   out of:  `)   
//     }else if(searchValue==-2){
//         anchor.setAttribute("href",`http://wa.me/?text=${code}[Class: L.K.G]:Number of Absent students:   out of:  `)
//     }else if(searchValue==-3){
//         anchor.setAttribute("href",`http://wa.me/?text=${code}[Class: U.K.G]:Number of Absent students:   out of:  `)
//     }else{
//  const item= JSON.parse(localStorage.getItem("name"));


//     anchor.setAttribute("href",`http://wa.me/?text=${code}[Class: ${searchValue}]:${item.join(",")}Number of Absent students:   out of:  `)

//     }

});


const getstu= document.getElementById("getstu");
getstu.addEventListener("click", async function (){
    const items= localStorage.getItem("cls");
    if(items==-1){
         const message = `[${code}][Nursery][${resultd}] ${informations.join(", ")} is/are absent today.. `;

anchor.setAttribute("href", `https://wa.me/?text=${encodeURIComponent(message)}`);  
    }else if(items==-2){
           const message = `[${code}][L.K.G][${resultd}]${informations.join(", ")} is/are absent today.. `;

anchor.setAttribute("href", `https://wa.me/?text=${encodeURIComponent(message)}`);
    }else if(items==-3){
           const message = `[${code}][U.K.G][${resultd}] ${informations.join(", ")} is/are absent today.. `;

anchor.setAttribute("href", `https://wa.me/?text=${encodeURIComponent(message)}`);
    }else{
           const message = `[${code}][${items}][${resultd}] ${informations.join(", ")} is/are absent today.. `;

anchor.setAttribute("href", `https://wa.me/?text=${encodeURIComponent(message)}`);
    }
//     const item= JSON.parse(localStorage.getItem("name"));
//    const message = `[${code}][${items}] ${informations.join(", ")} are absent today.. `;

// anchor.setAttribute("href", `https://wa.me/?text=${encodeURIComponent(message)}`);
if(informations.length==0){
  return  alert("Message bur di louk ,tar pisot saved koribo and sir k dibo")
}
   alert(informations + " is/are saved");
})


// Rakhi fol start
rakhiseebtn.addEventListener("click", async function  seerakhi(){
 try {
     destiny.textContent="Data is Loading...... ";
    const rasi= rakhiname.value;
const url= `https://api.api-ninjas.com/v1/horoscope?zodiac=${rasi}`
const result= await fetch(url, {
         method: 'GET',
        headers: { 'X-Api-Key': 'RuAB9t7d0gjCM9y41rLHIK3hbNzYQbEY0h5gLs8o',},
      
       contentType: 'application/json', // Instructs server on the data format
      //  cache: "no-store",
    });

    if(result.status != 200){
        //alert("Wrong Data")
       return destiny.textContent="Data is not Loading."
    }
 const data = await result.json();

  destiny.textContent=data.horoscope;

 }catch{
 destiny.textContent="System Error"
//alert(" Error")
 }
  
})



 

//Rakhi fol end
