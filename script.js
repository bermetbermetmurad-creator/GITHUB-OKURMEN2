// let Allobb =
// [
//     {
//         image: './img/1.jpg',
//         btn: 'add to card',
//         text: '',
//         textP: '$ 1000'
//     },
//      {
//         image: './img/2.jpg',
//         btn: 'add to card',
//         text: '',
//         textP: '$ 2000'
//     },
//      {
//         image: './img/3.jpg',
//         btn: 'add to card',
//         text: '',
//         textP: '$ 3000'
//     },
//      {
//         image: './img/4.jpg',
//         btn: 'add to card',
//         text: '',
//         textP: '$ 4000'
//     },
//      {
//         image: './img/5.jpg',
//         btn: 'add to card',
//         text: '',
//         textP: '$ 3000'
//     },
//      {
//         image: './img/6.jpg',
//         btn: 'add to card',
//         text: '',
//         textP: '$ 4000'
//     },
    
// ]
const allData = [
    { image: './img/1.jpg', btn: 'add to card', text: '', som: '$ 1000', price: 1000 },
    { image: './img/2.jpg', btn: 'add to card', text: '', som: '$ 2000', price: 2000 },
    { image: './img/3.jpg', btn: 'add to card', text: '', som: '$ 2500', price: 2500 },
    { image: './img/4.jpg', btn: 'add to card', text: '', som: '$ 1549', price: 1549 },
    { image: './img/5.jpg', btn: 'add to card', text: '', som: '$ 800', price: 800 },
    { image: './img/6.jpg', btn: 'add to card', text: '', som: '$ 799', price: 799 },
    { image: './img/7.jpg', btn: 'add to card', text: '', som: '$ 155', price: 155 },
    { image: './img/8.jpg', btn: 'add to card', text: '', som: '$ 499', price: 499 },
];

let all = document.querySelector('.section');


function createCourse(el) {
    return `
        <div class="parent">
            <div>
                <img src="${el.image}" onerror="this.onerror=null; this.src='https://placehold.co/240x220?text=Image+Not+Found';" alt="${el.text}">
                <button 
                    class="add-to-cart" 
                    data-name="${el.text}" 
                    data-price="${el.price}" 
                    data-price-text="${el.som}"
                    data-img="${el.image}">
                    ${el.btn}
                </button>
                <h1>${el.text}</h1>
                <h2>${el.som}</h2>
            </div>
        </div>
    `;
}


function renderCourse(pro){
    let items = [];
    pro.map((el) => {
        items.push(createCourse(el));
    });
    all.innerHTML = items.join('');
}

// Запуск отрисовки каталога при загрузке скрипта
renderCourse(allData);