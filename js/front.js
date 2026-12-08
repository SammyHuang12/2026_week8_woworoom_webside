let products = [];
let carts = [];

const basUrl = 'https://livejs-api.hexschool.io/api/livejs/v1/customer/';
const apiPath ='2026jsfinaltask';

const productSelect = document.querySelector('.productSelect');
const productWrap = document.querySelector('.productWrap');
const shoppingCartTableBody = document.querySelector('.shoppingCart-table tbody');

const discardAllBtn = document.querySelector('.discardAllBtn');

const customerName = document.querySelector('#customerName');
const customerPhone = document.querySelector('#customerPhone');
const customerEmail = document.querySelector('#customerEmail');
const customerAddress = document.querySelector('#customerAddress');
const tradeWay = document.querySelector('#tradeWay');
const orderInfoBtn = document.querySelector('.orderInfo-btn');

const orderInfoForm = document.querySelector('.orderInfo-form');

//篩選產品
productSelect.addEventListener('change', () =>{
  const filterData = productSelect.value === '全部'? products : products.filter(item =>   item.category === productSelect.value);
  printData(filterData);
})
 
productWrap.addEventListener('click', (event) =>{
  event.preventDefault();
  const id = event.target.dataset.id;  
  if (id) addCart(id);
})

shoppingCartTableBody.addEventListener('click', (event) =>{
  event.preventDefault();
  const id = event.target.dataset.id;  
  if (id) delCartItem(id);
})

discardAllBtn.addEventListener('click', (event) =>{
  event.preventDefault();
  delCat();
})

orderInfoBtn.addEventListener('click', (event) =>{
  event.preventDefault();
  if (!checkData()) return;  
  const formData =  {
    data: {
      user: {name    : customerName.value,
             tel     : customerPhone.value, 
             email   : customerEmail.value, 
             address : customerAddress.value, 
             payment : tradeWay.value
            }
    }
  }
  submitOrder(formData);
})


//取得商品API
function getProducts(){  
  axios
    .get(`${basUrl}/${apiPath}/products`)
    .then(function(response){
      products = response.data.products;
      printData(products);
     })
    .catch(function(error){
      console.error('商品資料取得失敗：',error.response?.data?.message || error.message);
    })
}

//取得購物車API
function getCarts(){
  axios
    .get(`${basUrl}/${apiPath}/carts`)
    .then(function(response){
      carts = response.data;
      printCart(carts);
    })
    .catch(function(error){
      console.error('購物車資料取得失敗：', error.response?.data?.message || error.message);
    })
}

function init(){
  getProducts();
  getCarts();
}
init();

//add cart API
function addCart(id){
  const data = {
    "data": {
      "productId": id,
      "quantity": 1,
    }
  }

  axios
    .post(`${basUrl}/${apiPath}/carts`,data)
    .then(function(response){
      carts = response.data;
      printCart(carts);
    })
    .catch(function(error){
      console.error('加入購物車失敗：', error.response?.data?.message || error.message);
    })

}

//del cart API
function delCat(){
  axios
    .delete(`${basUrl}/${apiPath}/carts`)
    .then(function(response){
      carts = response.data;
      printCart(carts);
    })
    .catch(function(error){
      console.error('清空購物車失敗：', error.response?.data?.message || error.message);
    })
}

//del cart item API
function delCartItem(id){
  axios
    .delete(`${basUrl}/${apiPath}/carts/${id}`)
    .then(function(response){
      carts = response.data;
      printCart(carts);
    })
    .catch(function(error){      
      console.error('刪除特定商品失敗：', error.response?.data?.message || error.message);
    })
}

//submit order
function submitOrder(data){
  axios
    .post(`${basUrl}/${apiPath}/orders`, data)
    .then(function(response){
      alert('感謝您的購買~^O^~!!')
      orderInfoForm.reset();
      getCarts();
  })
  .catch(function(error){
      console.error('送出訂單失敗：', error.response?.data?.message || error.message);
  })
}

//瀏覽產品列表
function printData(products){ 
  let str = ""; 
  products.forEach(item =>{
    str +=`<li class="productCard">
                <h4 class="productType">新品</h4>
                <img src="${item.images}" alt="">
                <a href="#" class="addCardBtn" data-id="${item.id}">加入購物車</a>
                <h3>${item.title}</h3>
                <del class="originPrice">NT$${item.origin_price.toLocaleString()}</del>
                <p class="nowPrice">NT$${item.price.toLocaleString()}</p>
            </li>`
  })
  productWrap.innerHTML = str;   //html結構+內容渲染到畫面上
}

//購物車資訊
function printCart(carts){
  let str = ""; 
  const shoppingCartTableBody = document.querySelector('.shoppingCart-table tbody');
  const finalTotal = document.querySelector('.finalTotal'); 
  const total = carts.finalTotal.toLocaleString();
  carts.carts.forEach(item =>{
    const id = item.id;
    const images = item.product.images;
    const title = item.product.title;
    const price = item.product.price.toLocaleString();
    const quantity = item.quantity;
    const subtotal = (item.product.price * item.quantity).toLocaleString();    
    str +=`<tr>
              <td><div class="cardItem-title">
                   <img src="${images}" alt="">
                   <p>${title}</p>
                  </div>
              </td>
              <td>NT$${price}</td>
              <td>${quantity}</td>
              <td>NT$${subtotal}</td>
              <td class="discardBtn">
                <a href="#" class="material-icons" data-id="${id}">clear</a>
              </td>
          </tr>`
  })
  shoppingCartTableBody.innerHTML = str;
  finalTotal.textContent = `NT$${total}`;
  
  if (total == 0) {
    orderInfoBtn.setAttribute('disabled', true);
  }else{
    orderInfoBtn.removeAttribute('disabled');
  }
}

//checkData
function checkData() {
  let isValid = true;

  const fields = [
    { input: customerName, message: '未填寫姓名' },
    { input: customerPhone, message: '未填寫電話' },
    { input: customerEmail, message: '未填寫 Email' },
    { input: customerAddress, message: '未填寫地址' }
  ];

  fields.forEach(item => {
    const value = item.input.value.trim();
    const message = item.input.nextElementSibling;

    // 清除舊的錯誤訊息
    message.textContent = '';

    // 檢查是否空白
    if (!value) {
      message.textContent = item.message;
      isValid = false;
    }
  });

  return isValid;
}
