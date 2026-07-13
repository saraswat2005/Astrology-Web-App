// =============================
// Astrology Arrays
// =============================

const compliments = [
"You have an amazing smile.",
"Your confidence is inspiring.",
"You light up every room.",
"You're stronger than you think.",
"You have a beautiful heart.",
"People enjoy being around you.",
"You are incredibly creative.",
"Your kindness makes a difference.",
"You always find a solution.",
"Your positivity is contagious.",
"You're doing great in life.",
"You deserve every success.",
"You are smart and talented.",
"Your hard work will pay off.",
"You inspire others every day.",
"You have great leadership skills.",
"You make people feel valued.",
"Your future looks bright.",
"You are one of a kind.",
"Your ideas are brilliant.",
"You are growing every day.",
"You have a powerful mindset.",
"You're capable of amazing things.",
"Your determination is admirable.",
"You spread happiness everywhere.",
"You have incredible potential.",
"You make difficult things look easy.",
"Your presence is comforting.",
"You deserve all the happiness.",
"Believe in yourself always.",
"Today is going to be your lucky day."
];

const recommendations = [
"Drink more water today.",
"Read 10 pages of a book.",
"Take a 15-minute walk.",
"Call someone you love.",
"Practice gratitude.",
"Meditate for 10 minutes.",
"Exercise for at least 30 minutes.",
"Learn something new.",
"Write your goals.",
"Sleep at least 8 hours.",
"Eat more fruits today.",
"Reduce screen time.",
"Listen to your favorite music.",
"Help someone today.",
"Save some money.",
"Spend time with family.",
"Relax and breathe deeply.",
"Stay away from negativity.",
"Organize your workspace.",
"Try a healthy meal.",
"Smile more often.",
"Believe in yourself.",
"Avoid unnecessary stress.",
"Take small breaks.",
"Watch something inspiring.",
"Practice self-care.",
"Start something you've delayed.",
"Write a journal.",
"Think positively.",
"End your day with gratitude."
];

const predictions = [
"Today is your lucky day.",
"A pleasant surprise awaits you.",
"Success is closer than you think.",
"Someone special is thinking about you.",
"Your hard work will soon pay off.",
"A new opportunity is coming.",
"Happiness is on the way.",
"Trust your instincts.",
"Good news is around the corner.",
"Confidence will open doors.",
"You will overcome every challenge.",
"An exciting journey awaits.",
"A positive change is near.",
"Dreams are becoming reality.",
"Today is perfect for new beginnings.",
"Unexpected money may come.",
"Kindness will return to you.",
"A friendship will grow stronger.",
"Patience brings rewards.",
"Someone appreciates your efforts.",
"A wish is about to come true.",
"Believe in miracles.",
"You attract positive energy.",
"The best is yet to come.",
"Your smile inspires others.",
"A hidden talent will shine.",
"Take the risk.",
"Success is very close.",
"A memorable day awaits.",
"Keep moving forward.",
"The universe supports you."
];

// =============================
// Zodiac Icons
// =============================

const zodiacIcons = {

Aries:"♈",
Taurus:"♉",
Gemini:"♊",
Cancer:"♋",
Leo:"♌",
Virgo:"♍",
Libra:"♎",
Scorpio:"♏",
Sagittarius:"♐",
Capricorn:"♑",
Aquarius:"♒",
Pisces:"♓"

};

// =============================
// Animated Stars
// =============================

const stars = document.getElementById("stars");

for(let i=0;i<180;i++){

    const star=document.createElement("div");

    star.className="star";

    star.style.left=Math.random()*100+"vw";

    star.style.top=Math.random()*100+"vh";

    star.style.animationDelay=Math.random()*3+"s";

    star.style.opacity=Math.random();

    stars.appendChild(star);

}

// =============================
// Zodiac Function
// =============================

function getZodiac(day,month){

if((month==3 && day>=21)||(month==4 && day<=19))
return "Aries";

if((month==4 && day>=20)||(month==5 && day<=20))
return "Taurus";

if((month==5 && day>=21)||(month==6 && day<=20))
return "Gemini";

if((month==6 && day>=21)||(month==7 && day<=22))
return "Cancer";

if((month==7 && day>=23)||(month==8 && day<=22))
return "Leo";

if((month==8 && day>=23)||(month==9 && day<=22))
return "Virgo";

if((month==9 && day>=23)||(month==10 && day<=22))
return "Libra";

if((month==10 && day>=23)||(month==11 && day<=21))
return "Scorpio";

if((month==11 && day>=22)||(month==12 && day<=21))
return "Sagittarius";

if((month==12 && day>=22)||(month==1 && day<=19))
return "Capricorn";

if((month==1 && day>=20)||(month==2 && day<=18))
return "Aquarius";

return "Pisces";

}

// =============================
// Form Submit
// =============================

const form=document.getElementById("astroform");

form.addEventListener("submit",(e)=>{

e.preventDefault();

const name=document.getElementById("name").value;

const surname=document.getElementById("surname").value;

const day=Number(document.getElementById("day").value);

const month=Number(document.getElementById("month").value);

const year=Number(document.getElementById("year").value);

const zodiac=getZodiac(day,month);

document.getElementById("zodiacIcon").textContent=
`${zodiacIcons[zodiac]} ${zodiac}`;

const compliment=
compliments[(day-1)%compliments.length];

const recommendation=
recommendations[(day*month)%recommendations.length];

const prediction=
predictions[(name.length*surname.length+year)%predictions.length];

const report=`

✨ Hello ${name} ${surname}

♈ Zodiac Sign : ${zodiac}

💖 ${compliment}

🔮 Prediction

${prediction}

📌 Recommendation

${recommendation}

🌟 Keep believing in yourself.
The stars always shine for those who never stop dreaming.

`;

document.getElementById("result").textContent=report;

document.getElementById("resultCard")
.classList.remove("hidden");

});

// ======================================
// Fade Animation Every Prediction
// ======================================

function showResultCard(){

    const card = document.getElementById("resultCard");

    card.classList.remove("hidden");

    card.style.animation = "none";

    card.offsetHeight;

    card.style.animation = "fade .8s";

}

form.addEventListener("submit", () => {

    setTimeout(() => {

        showResultCard();

    },100);

});


// ======================================
// Download Prediction as PDF
// ======================================

const downloadBtn = document.getElementById("downloadBtn");

downloadBtn.addEventListener("click",()=>{

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF();

    pdf.setFont("Times");

    pdf.setFontSize(20);

    pdf.text("Astrology Report",20,20);

    pdf.setFontSize(13);

    pdf.text(

        document.getElementById("result").innerText,

        20,

        40

    );

    pdf.save("Astrology_Report.pdf");

});


// ======================================
// Share Prediction
// ======================================

const shareBtn = document.getElementById("shareBtn");

shareBtn.addEventListener("click",()=>{

    const text = document.getElementById("result").innerText;

    if(navigator.share){

        navigator.share({

            title:"My Astrology Prediction",

            text:text

        });

    }

    else{

        navigator.clipboard.writeText(text);

        alert("Prediction copied to clipboard.");

    }

});


// ======================================
// Background Music
// ======================================

const music = document.getElementById("music");

const musicBtn = document.getElementById("musicBtn");

let playing = false;

musicBtn.addEventListener("click",()=>{

    if(!playing){

        music.play();

        playing = true;

        musicBtn.innerHTML =

        '<i class="fa-solid fa-pause"></i> Pause Music';

    }

    else{

        music.pause();

        playing = false;

        musicBtn.innerHTML =

        '<i class="fa-solid fa-music"></i> Play Music';

    }

});


// ======================================
// Floating Moon Glow
// ======================================

const moon = document.querySelector(".moon");

moon.addEventListener("mouseover",()=>{

    moon.style.boxShadow =

    "0 0 60px white,0 0 120px gold";

});

moon.addEventListener("mouseleave",()=>{

    moon.style.boxShadow =

    "0 0 30px white,0 0 60px white";

});


// ======================================
// Welcome Message
// ======================================

window.addEventListener("load",()=>{

    setTimeout(()=>{

        alert("✨ Welcome to Astrology Insights!\n\nEnter your details to discover today's prediction.");

    },600);

});


// ======================================
// Input Focus Effect
// ======================================

const inputs = document.querySelectorAll("input");

inputs.forEach(input=>{

    input.addEventListener("focus",()=>{

        input.style.boxShadow="0 0 15px gold";

    });

    input.addEventListener("blur",()=>{

        input.style.boxShadow="none";

    });

});


// ======================================
// Live Clock
// ======================================

const subtitle = document.querySelector(".subtitle");

setInterval(()=>{

    const now = new Date();

    subtitle.innerHTML =

    `✨ Cosmic Time • ${now.toLocaleTimeString()}`;

},1000);
// =====================================
// Lucky Colors
// =====================================

const luckyColors = [
"Red",
"Blue",
"Green",
"Purple",
"Golden",
"Pink",
"Orange",
"White",
"Black",
"Silver",
"Brown",
"Cyan"
];

// =====================================
// Lucky Gemstones
// =====================================

const gemstones = [
"Ruby 💎",
"Emerald 💚",
"Sapphire 🔷",
"Diamond 💍",
"Topaz ✨",
"Pearl 🤍",
"Opal 🌈",
"Amethyst 💜",
"Garnet ❤️",
"Turquoise 🩵",
"Aquamarine 🌊",
"Moonstone 🌙"
];

// =====================================
// Lucky Days
// =====================================

const luckyDays = [
"Monday",
"Tuesday",
"Wednesday",
"Thursday",
"Friday",
"Saturday",
"Sunday"
];

// =====================================
// Compatibility
// =====================================

const compatibility = {

Aries:"Leo ♌",

Taurus:"Virgo ♍",

Gemini:"Libra ♎",

Cancer:"Scorpio ♏",

Leo:"Sagittarius ♐",

Virgo:"Capricorn ♑",

Libra:"Aquarius ♒",

Scorpio:"Pisces ♓",

Sagittarius:"Aries ♈",

Capricorn:"Taurus ♉",

Aquarius:"Gemini ♊",

Pisces:"Cancer ♋"

};

// =====================================
// Lucky Number Generator
// =====================================

function luckyNumber(){

    return Math.floor(Math.random()*99)+1;

}

// =====================================
// Lucky Percentage
// =====================================

function luckyPercent(){

    return Math.floor(Math.random()*51)+50;

}

// =====================================
// Moon Phases
// =====================================

const moonPhase=[

"🌑 New Moon",

"🌒 Waxing Crescent",

"🌓 First Quarter",

"🌔 Waxing Gibbous",

"🌕 Full Moon",

"🌖 Waning Gibbous",

"🌗 Last Quarter",

"🌘 Waning Crescent"

];

// =====================================
// Shooting Stars
// =====================================

setInterval(()=>{

const star=document.createElement("div");

star.style.position="fixed";

star.style.left=Math.random()*window.innerWidth+"px";

star.style.top="-20px";

star.style.width="3px";

star.style.height="70px";

star.style.background="white";

star.style.transform="rotate(45deg)";

star.style.boxShadow="0 0 15px white";

star.style.zIndex="-1";

star.style.transition="2s linear";

document.body.appendChild(star);

setTimeout(()=>{

star.style.transform="translate(500px,600px) rotate(45deg)";

star.style.opacity="0";

},50);

setTimeout(()=>{

star.remove();

},2200);

},5000);


// =====================================
// Enhance Prediction
// =====================================

form.addEventListener("submit",()=>{

const day=Number(document.getElementById("day").value);

const month=Number(document.getElementById("month").value);

const zodiac=getZodiac(day,month);

const color=luckyColors[(day+month)%luckyColors.length];

const gem=gemstones[(day*month)%gemstones.length];

const lucky=luckyNumber();

const percent=luckyPercent();

const moon=moonPhase[(day+month)%moonPhase.length];

const match=compatibility[zodiac];

document.getElementById("result").innerHTML += `

<br><br>

🍀 Lucky Number : <b>${lucky}</b>

<br><br>

🎨 Lucky Color : <b>${color}</b>

<br><br>

💎 Lucky Gemstone : <b>${gem}</b>

<br><br>

📅 Lucky Day : <b>${luckyDays[day%7]}</b>

<br><br>

💖 Best Compatibility : <b>${match}</b>

<br><br>

🌙 Moon Energy : <b>${moon}</b>

<br><br>

⭐ Today's Luck : <b>${percent}%</b>

`;

});


// =====================================
// Typewriter Effect
// =====================================

function typeWriter(element,text,speed=20){

element.innerHTML="";

let i=0;

const timer=setInterval(()=>{

element.innerHTML+=text.charAt(i);

i++;

if(i>=text.length){

clearInterval(timer);

}

},speed);

}


// =====================================
// Button Ripple Effect
// =====================================

const btn=document.querySelector(".btn");

btn.addEventListener("click",(e)=>{

const circle=document.createElement("span");

const size=100;

circle.style.width=size+"px";

circle.style.height=size+"px";

circle.style.position="absolute";

circle.style.borderRadius="50%";

circle.style.background="rgba(255,255,255,.4)";

circle.style.left=e.offsetX-size/2+"px";

circle.style.top=e.offsetY-size/2+"px";

circle.style.animation="ripple .7s";

btn.appendChild(circle);

setTimeout(()=>{

circle.remove();

},700);

});


// =====================================
// Greeting
// =====================================

const hour=new Date().getHours();

let greet="";

if(hour<12){

greet="Good Morning ☀️";

}

else if(hour<18){

greet="Good Afternoon 🌤️";

}

else{

greet="Good Evening 🌙";

}

console.log(greet);