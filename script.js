var pinyatas = [
    { name: 'Єдиноріг', price: 550, cat: 'kids', desc: 'Чарівна піньята для дівчаток', img: 'https://images.prom.ua/3952722417_w640_h640_pinyata-yedinorig-yedinorizhok.jpg' },
    { name: 'Кавун', price: 400, cat: 'fruit', desc: 'Соковитий літній настрій', img: 'https://images.prom.ua/3805087832_w640_h640_pinyata-arbuz-pinata.jpg' },
    { name: 'Динозавр', price: 650, cat: 'kids', desc: 'Могутній Ті-Рекс для вечірки', img: 'https://images.prom.ua/4021982677_w640_h320_pinyata-dinozavr-drakon.jpg' },
    { name: 'Ананас', price: 480, cat: 'fruit', desc: 'Тропічне свято у вас вдома', img: 'https://images.prom.ua/3805288867_w640_h640_3805288867.jpg' },
    { name: 'Зірка', price: 350, cat: 'all', desc: 'Класична золота зірка', img: 'https://images.prom.ua/6528905601_w640_h640_6528905601.jpg' },
    { name: 'Бетмен', price: 800, cat: 'kids', desc: 'Супергеройський сюрприз', img: 'https://creativeplay.com.ua/img/products/original/k4sKQemEZ_tyY0CFfT2udMSGOg6NBX3a.webp?v=1773486774' },
    { name: 'Пончик', price: 420, cat: 'fruit', desc: 'Солодкий декор для свята', img: 'https://ideaopt.com.ua/image/cache/catalog/pinjata/0006-632-500x500.jpg' },
    { name: 'Ракета', price: 750, cat: 'kids', desc: 'Космічна подорож для дітей', img: 'https://idea.kh.ua/image/cache/catalog/tovary/tovaridljaprazdnika/pinata/img_e7780-800x800.jpg' }
];

var newsList = [
    { title: "Ми відкрилися!", date: "11.05.2023", type: "normal", text: "Ласкаво просимо до нашого магазину піньят. У нас найкращі ціни!" },
    { title: "АКЦІЯ НА ВИХІДНІ", date: "21.03.2026", type: "important", text: "Тільки в цю суботу знижка -20% на всі піньяти у формі фруктів!" },
    { title: "УВАГА: НОВИЙ ГРАФІК", date: "14.03.2026", type: "very-important", text: "Ми працюємо щодня 12:00 до 22:00. Чекаємо на вас!" }
];

var cart = [];
var iter = 0;
var step = 4;
var currentCategory = 'all';

window.onload = function() {
    moreitem();
    drawNews();
    startAds();
    if(localStorage.getItem('isSubscribed') == null){
        setTimeout(()=>document.getElementById('subscribePanel').style.display='block',5000);
    }
};

function moreitem() {
    var cardBox = document.getElementById("gallery");
    var limit = iter + step;
    var filtered = pinyatas.filter(item => currentCategory == 'all' || item.cat == currentCategory);

    while(iter < limit && iter < filtered.length){
        var item = filtered[iter];
        cardBox.innerHTML += `
        <div class="item-card">
            <img src="${item.img}">
            <h3>${item.name}</h3>
            <p>${item.desc}</p>
            <b>${item.price} грн</b><br><br>
            <button onclick="addToCart('${item.name}')">В кошик</button>
        </div>`;
        iter++;
    }

    document.getElementById("more").style.display = (iter >= filtered.length) ? 'none' : 'inline-block';
}

function filterItems() {
    var val = document.getElementById("searchInput").value.toLowerCase();
    var cardBox = document.getElementById("gallery");
    cardBox.innerHTML = "";
    for(var i=0;i<pinyatas.length;i++){
        if(pinyatas[i].name.toLowerCase().includes(val)){
            cardBox.innerHTML += `
            <div class="item-card">
                <img src="${pinyatas[i].img}">
                <h3>${pinyatas[i].name}</h3>
                <b>${pinyatas[i].price} грн</b>
            </div>`;
        }
    }
    document.getElementById("more").style.display='none';
}

function changeCat(cat) {
    currentCategory = cat;
    iter = 0;
    document.getElementById("gallery").innerHTML = "";
    moreitem();
}

function draw() {
    var sortType = document.getElementById("sortPrice").value;
    var filtered = pinyatas.filter(item => currentCategory=='all'||item.cat==currentCategory);

    if(sortType=="up") filtered.sort((a,b)=>a.price-b.price);
    else if(sortType=="down") filtered.sort((a,b)=>b.price-a.price);

    document.getElementById("gallery").innerHTML="";
    iter = 0;
    filtered.forEach((item,i)=>{
        if(i < step){
            document.getElementById("gallery").innerHTML += `
            <div class="item-card">
                <img src="${item.img}">
                <h3>${item.name}</h3>
                <p>${item.desc}</p>
                <b>${item.price} грн</b><br><br>
                <button onclick="addToCart('${item.name}')">В кошик</button>
            </div>`;
            iter++;
        }
    });
}

function drawNews(){
    var area = document.getElementById("newsArea");
    area.innerHTML="";
    newsList.forEach(n=>{
        area.innerHTML += `
        <div class="news-item ${n.type}" onclick="toggleNews(this)">
            <strong>${n.title}</strong> <small>${n.date}</small>
            <p class="news-content" style="display:none; margin-top:10px;">${n.text}</p>
        </div>`;
    });
}

function toggleNews(el){
    var text = el.querySelector(".news-content");
    text.style.display = (text.style.display=="none") ? "block":"none";
}

function addToCart(title){
    cart.push(title);
    document.getElementById("count").innerText = cart.length;
}

function openCartPanel(){
    var panel = document.getElementById("cartSide");
    panel.classList.toggle("open");
    var list = document.getElementById("cartList");
    list.innerHTML = (cart.length==0)?"Кошик порожній":"";
    cart.forEach(item=>list.innerHTML+="<div>• "+item+"</div>");
}

function startAds(){
    setTimeout(()=>{
        document.getElementById("modalAds").style.display="block";
        var sec=5;
        var timer=document.getElementById("seconds");
        var countdown=setInterval(()=>{
            sec--;
            timer.innerText = sec;
            if(sec<=0){
                clearInterval(countdown);
                var btn=document.getElementById("closeAds");
                btn.disabled=false;
                btn.innerText="Закрити рекламу";
                btn.onclick = ()=>document.getElementById("modalAds").style.display="none";
            }
        },1000);
    },3000);
}

function showAuth(){
    var login=prompt("Введіть ваш логін:");
    if(login) alert("Вітаємо, "+login+"!");
}

function saveSub(choice){
    if(choice) localStorage.setItem('isSubscribed','yes');
    document.getElementById('subscribePanel').style.display='none';
}

window.onscroll = function(){
    var btn = document.getElementById("toTop");
    btn.style.display = (window.scrollY > window.innerHeight*2/3) ? 'block':'none';
};

function scrollToTop(){ 
    window.scrollTo({top:0, behavior:"smooth"}); 
}