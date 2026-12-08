let data = [];
// let cat = [];
const baseUrl ='https://livejs-api.hexschool.io/api/livejs/v1/admin/';
const apiPath = 'jsfinaltask';
const uid = 'dXJDVv4riWSz4Qis0qzSeQEQHTr1';
const config = {
  headers: {
    Authorization: uid,
  },
};

const orderPageTable = document.querySelector('.orderPage-table tbody');

axios
  .get(`${baseUrl}${apiPath}/orders`, config)
  .then(function(response){
    data =response.data.orders;
    printOrders(data);
   })
  .catch(function(error){
  console.log(error);
})

function printOrders (data){
  let cat = [];
  console.log(cat);
  let str ='';
  console.log(data)
  data.forEach(item =>{
  const id = item.id;
  const name = item.user.name;
  const tel = item.user.tel;
  const add = item.user.address;
  const email = item.user.email;
  const orderDate = formatDate(item.createdAt);
   
    str +=`<tr>
             <td>${id}</td>
             <td>
                 <p>${name}</p>
                 <p>${tel}</p>
             </td>
             <td>${add}</td>
             <td>${email}</td>
             <td>`
             
      item.products.forEach(k =>{
        const proName = k.title;
        const proNum = k.quantity;
        const category = k.category;
        // cat [category] = cat [category] ? cat [category] +1 : 1; 
        // 陣列.find(item => 判斷條件);
        console.log(category);
        console.log(k);
        console.log(cat);
        console.log(cat.find(item => item[0] === category));
        // cat = cat.find(item => item[0] === category) ? cat[[category][1]] =2 : cat.push([category, 1]); 
        
        if (cat.find(item => item[0] === category)){
          cat[[category][1]]++;
          console.log(cat);
        }else{
          cat.push([category, 1]);
          console.log(cat);
          console.log('----------------')
        }
      
        str +=`<p>${proName} X ${proNum}</p>`
      })             
                
      str +=      ` </td>
             <td>${orderDate}</td>
             <td class="orderStatus">
                 <a href="#">未處理</a>
             </td>
             <td>
                <input type="button" class="delSingleOrder-Btn" value="刪除">
             </td>
           </tr>`
  } );
  // console.log(str);
  printChart(cat);
  orderPageTable.innerHTML = str;
}

function formatDate(timestamp){  
  if(String(timestamp).length === 10) timestamp = timestamp * 1000;
  timestamp = new Date(timestamp).toLocaleDateString('zh-TW', 
      {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
      });  
  return timestamp
}

function printChart(data){
  // console.log(data);
  console.log(typeof data)
  // C3.js
  let chart = c3.generate({
      bindto: '#chart', // HTML 元素綁定
      data: {
        type: "pie",
        // columns: [
        // ['Louvre 雙人床架', 1],
        // ['Antony 雙人床架', 2],
        // ['Anty 雙人床架', 3],
        // ['其他', 4],
        // ],
        columns:data,
        colors:{
            "Louvre 雙人床架":"#DACBFF",
            "Antony 雙人床架":"#9D7FEA",
            "Anty 雙人床架": "#5434A7",
            "其他": "#301E5F",
        }
      },
  });  
}