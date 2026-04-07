//menu
const menuContainer=document.getElementById('menu-container');

const menuBar = document.querySelector(".menu-bar");

document.getElementById("menu-icon").addEventListener("click", () => {
  menuBar.classList.toggle("show-menu");
});

let menuList=[
    'resources/img/img-1.jpg',
    'resources/img/img-2.jpg',
    'resources/img/img-3.jpg',
    'resources/img/img-4.jpg',
    'resources/img/img-5.jpg',
    'resources/img/img-6.jpg',
    'resources/img/img-7.jpg',
    'resources/img/img-8.jpg'
];
menuList.forEach(item => {
    let imgContainer=document.createElement('div');
    imgContainer.classList.add('menu-item')
    let itemImg=document.createElement('img');
    itemImg.classList.add('item-img');
    // itemImg.setAttribute('data-aos','zoom-in');
    // itemImg.setAttribute('data-aos-duration','1000');
    itemImg.src=item;
    itemImg.loading="lazy";
    imgContainer.appendChild(itemImg);
    menuContainer.appendChild(imgContainer);    
});

//cities
const cityContainer=document.getElementById('city-container');

let citiesList=[
    {
        cityName:'INDIA',
        img:'resources/img/red-fort.png',
        users:6500,
        chefs:50,
        twitter:'@omnifood_in',
    },
    {
        cityName:'UNITED STATES',
        img:'resources/img/us.jpg',
        users:7000,
        chefs:100,
        twitter:'@omnifood_us',
    },
    {
        cityName:'BRITAIN',
        img:'resources/img/uk.jpg',
        users:5000,
        chefs:50,
        twitter:'@omnifood_uk',
    },
    {
        cityName:'FRANCE',
        img:'resources/img/paris.jpg',
        users:6500,
        chefs:70,
        twitter:'@omnifood_fr',
    }
];
citiesList.forEach(city=>{
    let cityBox=`
            <div class="city-box">
                <div class="city">
                    <img src="${city.img}" alt="city-img" loading="lazy" class="city-img">
                </div>
                <div class="city-description">
                    <p>${city.cityName}</p>
                    <div>
                        <ion-icon name="person-circle-outline" class="user-icon"></ion-icon>
                        <p>${city.users}+ Users</p>
                    </div>
                    <div>
                        <ion-icon name="restaurant" class="chef-icon"></ion-icon>
                        <p>${city.chefs}+ Chefs</p>
                    </div>
                    <div>
                        <ion-icon name="logo-twitter" class="twitter-icon"></ion-icon>
                        <a href="#">${city.twitter}</a>
                    </div>
                </div>
            </div>            
    `
    cityContainer.insertAdjacentHTML('beforeend',cityBox);
});

//reviews

let reviewList=[
    {
        review:"The meals are fresh, tasty, and always on time. It feels like having a personal chef every day!",
        user:"— Ananya R",
    },
    {
        review:"I love how easy it is to order and the variety of healthy options. Truly a game-changer for busy schedules.",
        user:"— Michael T",
    },
    {
        review:"Omnifood has completely replaced my junk food cravings. The organic ingredients make a huge difference.",
        user:"— Sophie L",
    },
    {
        review:"Fast delivery, delicious food, and great customer service. I can’t imagine my routine without it now.",
        user:"— Rahul K"

    }
]

const reviewsContainer=document.getElementById('reviews-container');

reviewList.forEach(review=>{
    let reviewBox=document.createElement('blockquote');//we can use div tag
    reviewBox.classList.add('review-box');

    let reviewContent=document.createElement('p');
    reviewContent.innerText=`${review.review}`;
    reviewContent.classList.add('review-content');

    reviewBox.appendChild(reviewContent);

    let userName=document.createElement('cite');//we can use p tag
    userName.classList.add('user-name');
    userName.innerText=`${review.user}`;
    reviewBox.appendChild(userName);

    reviewsContainer.appendChild(reviewBox);
})