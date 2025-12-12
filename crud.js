let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');

// get total


let mood='create';
let tmp;//متغير وهمي لاجل جميع الدوال تكون تعرفه 





function getTotal() {
    if (price.value !== '') {
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = '#040';
    } else {
        total.innerHTML = '';
        total.style.background = '#a00d02';
    }
}

let datapro;
if (localStorage.product != null) {
    datapro = JSON.parse(localStorage.product);
} else {
    datapro = [];
}

submit.onclick = function() {
    let newpro = {
        title: title.value,
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value,
    };
    if(mood == 'create'){
          if(newpro.count >1){
        for(let i = 0; i<newpro.count;i++){
             datapro.push(newpro);
        }
    }else{
        datapro.push(newpro);
    }

    }else{
        datapro[tmp]=newpro;
        mood='create';
        submit.innerHTML='create';
        count.style.display ='block';
    }
  
    localStorage.setItem('product', JSON.stringify(datapro));
    clearData();
    showdata();
};

function clearData() {
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    total.innerHTML = '';
    count.value = '';
    category.value = '';
}

function showdata() {
    getTotal()
    let table = '';
    for (let i = 0; i < datapro.length; i++) {
        table += `
            <tr>
                <td>${i + 1}</td>
                <td>${datapro[i].title}</td>
                <td>${datapro[i].price}</td>
                <td>${datapro[i].taxes}</td>
                <td>${datapro[i].ads}</td>
                <td>${datapro[i].discount}</td>
                <td>${datapro[i].total}</td>
                <td>${datapro[i].category}</td>
                <td><button onclick="updatedat(${i})" id="update">update</button></td>
                <td><button onclick="deletedata(${i})" id="delete">delete</button></td>
            </tr>
        `;
    }
    document.getElementById('tbody').innerHTML = table;
    let btndelete =document.getElementById('deleteAll');
    if(datapro.length > 0 ){
        btndelete.innerHTML= `
        <button onclick="deleteAll()">delet All(${datapro.length})</button>
        `
    }else{
         btndelete.innerHTML= "";
    }

}
function deletedata(i){

    datapro.splice(i,1);
    localStorage.product = JSON.stringify(datapro)
    showdata()
}

function updatedat(i){
    title.value =datapro[i].title;
    price.value =datapro[i].price;
    taxes.value =datapro[i].taxes;
    ads.value =datapro[i].ads;
    discount.value =datapro[i].discount;
    category.value =datapro[i].category;
    count.style.display = 'none';
    submit.innerHTML ="update"
    mood ="update";
    tmp=i;
    scroll({
        top:0,
        behavior:'smooth'
    })
    

getTotal()
}

let searchmood ='title';

function searchMood(id){
    let search=document.getElementById('search');
    if(id == 'SearchTitle'){
        searchmood ='title';
        search.placeholder = 'search By title';
    }else{
        searchmood ='category';
        search.placeholder = 'search By category';
    }
search.focus()
}

function deleteAll(){
    localStorage.clear()
    datapro.splice(0);
    showdata()
}


showdata();

// Loader عند بداية التشغيل
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').style.display = 'none';
  }, 1000);
});

// وضع نهاري/ليلي
const toggleBtn = document.getElementById('toggleMode');
toggleBtn.onclick = () => {
  document.body.classList.toggle('light-mode');
  toggleBtn.textContent = document.body.classList.contains('light-mode') ? '🌙' : '☀️';
}

// تحديث الإحصائيات الحيّة
function updateStats() {
  const totalProducts = datapro.length;
  const prices = datapro.map(p => Number(p.price));
  const avgPrice = prices.length ? (prices.reduce((a,b)=>a+b,0)/prices.length).toFixed(2) : 0;
  const maxPrice = prices.length ? Math.max(...prices) : 0;
  const minPrice = prices.length ? Math.min(...prices) : 0;

  document.getElementById('totalProducts').textContent = totalProducts;
  document.getElementById('avgPrice').textContent = avgPrice;
  document.getElementById('maxPrice').textContent = maxPrice;
  document.getElementById('minPrice').textContent = minPrice;
}

// البحث الذكي مع تمييز النتائج
const searchInput = document.getElementById('search');
searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();
  const rows = document.querySelectorAll('#tbody tr');
  let found = false;

  rows.forEach(row => {
    row.classList.remove('highlight');
    const cell = searchmood === 'title' ? row.children[1] : row.children[7];
    if(cell.textContent.toLowerCase().includes(query) && query !== ''){
      row.classList.add('highlight');
      found = true;
    }
  });

  if(!found && query !== '') {
    document.getElementById('tbody').innerHTML = `<tr><td colspan="10">❌ No matching results</td></tr>`;
  } else if(query === '') {
    showdata(); // إعادة عرض جميع البيانات
  }
});

// تعديل showdata لإضافة تحديث الإحصائيات
function showdata() {
  getTotal();
  let table = '';
  for (let i = 0; i < datapro.length; i++) {
      table += `
          <tr>
              <td>${i + 1}</td>
              <td>${datapro[i].title}</td>
              <td>${datapro[i].price}</td>
              <td>${datapro[i].taxes}</td>
              <td>${datapro[i].ads}</td>
              <td>${datapro[i].discount}</td>
              <td>${datapro[i].total}</td>
              <td>${datapro[i].category}</td>
              <td><button onclick="updatedat(${i})" id="update">update</button></td>
              <td><button onclick="deletedata(${i})" id="delete">delete</button></td>
          </tr>
      `;
  }
  document.getElementById('tbody').innerHTML = table;
  let btndelete =document.getElementById('deleteAll');
  if(datapro.length > 0 ){
      btndelete.innerHTML= `<button onclick="deleteAll()">delet All(${datapro.length})</button>`
  } else { btndelete.innerHTML= ""; }

  updateStats(); // تحديث الإحصائيات عند كل عملية
}
