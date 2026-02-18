let services = [

{
name:"💇 DỊCH VỤ TÓC",
items:[
{name:"Dầu thường", price:30000},
{name:"Dầu cặp", price:50000},
{name:"Tạo kiểu", price:30000},
{name:"Cắt", price:50000},
{name:"Uốn ép", price:600000},
{name:"Uốn ép phục hồi", price:800000},
{name:"Dập xù - làm phồng", price:150000},
{name:"Nhuộm màu", price:600000},
{name:"Chấm chân", price:120000},
{name:"Phủ bạc", price:600000},
{name:"Màu đen", price:200000},
{name:"Tẩy tóc", price:1000000}
]
},

{
name:"💆 HẤP PHỤC HỒI",
items:[
{name:"Hấp dưỡng", price:120000},
{name:"Karseell", price:150000},
{name:"Nissiplus", price:150000},
{name:"Collagen Sophia", price:200000},
{name:"Combo phục hồi", price:800000}
]
},

{
name:"👁️ NỐI MI",
items:[
{name:"Mi Classic", price:100000},
{name:"Mi thỏ", price:150000},
{name:"Mi thiết kế", price:250000},
{name:"Mi Volume", price:200000},
{name:"Mi chùm", price:150000},
{name:"Dặm mi", price:70000},
{name:"Tháo mi", price:30000}
]
},

{
name:"💅 DỊCH VỤ NAIL",
items:[
{name:"Nhặt da sửa móng", price:20000},
{name:"Phá gel tháo móng", price:20000},
{name:"Sơn gel", price:80000},
{name:"Cứng móng", price:10000},
{name:"Úp móng + sơn gel", price:120000},
{name:"Nối móng + đắp gel", price:180000},
{name:"Đắp gel móng thật", price:80000},
{name:"Design 1 móng", price:5000},
{name:"Đính đá charm", price:25000}
]
},

{
name:"💄 MAKEUP",
items:[
{name:"Makeup cô dâu cưới chính", price:1000000},
{name:"Makeup ăn hỏi", price:800000},
{name:"Makeup báo hỷ", price:800000},
{name:"Makeup tiệc tối", price:600000},
{name:"Takecare full tiệc", price:400000},
{name:"Makeup bà sui", price:500000},
{name:"Makeup chú rể", price:200000},
{name:"Makeup khách tiệc VIP1", price:150000},
{name:"Makeup khách tiệc VIP2", price:250000},
{name:"Makeup khách tiệc VIP3", price:350000}
]
}

];


let cart=[];

function loadServices(){
    let html="";
    services.forEach((s,i)=>{
       html+=`
<div class="card">
    <div class="card-content">

        <h3 class="service-title">${s.name}</h3>
        <button onclick="showItems(${i})">Xem bảng giá</button>
        <div id="items${i}"></div>
    </div>
</div>`;

    });
    document.getElementById("serviceList").innerHTML=html;
}

function showItems(i){
    let html="";
    services[i].items.forEach(item=>{
      html+=`
<p>
<span class="service-name">${item.name}</span>
<span class="service-price">${item.price.toLocaleString()}đ</span>
<button onclick='add("${item.name}",${item.price})'>Chọn</button>
</p>`;

    });
    document.getElementById("items"+i).innerHTML=html;
}

function add(name,price){
    cart.push({name,price});
    renderCart();
}

function renderCart(){
    if(cart.length===0){
        document.getElementById("cart").innerHTML="Chưa chọn dịch vụ";
        return;
    }

    let html="";
    let total=0;

    cart.forEach(s=>{
        html+=`<p>${s.name} - ${s.price.toLocaleString()}đ</p>`;
        total+=s.price;
    });

    html+=`<hr><h3>Tổng tiền: ${total.toLocaleString()}đ</h3>`;
    document.getElementById("cart").innerHTML=html;
}

function book(){

    let name=document.getElementById("name").value.trim();
    let phone=document.getElementById("phone").value.trim();
    let date=document.getElementById("date").value;
    let time=document.getElementById("time").value;

    if(!name || !phone || !date || !time){
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    if(!/^[0-9]{9,11}$/.test(phone)){
        alert("Số điện thoại không hợp lệ!");
        return;
    }

    if(cart.length===0){
        alert("Bạn chưa chọn dịch vụ!");
        return;
    }
alert("Đặt lịch thành công!\nNgày: " + date + "\nGiờ: " + time);

    let bookingData={
        name,
        phone,
        date,
        time,
        services:cart,
        total:cart.reduce((t,s)=>t+s.price,0)
    };

    fetch("https://jsonplaceholder.typicode.com/posts",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(bookingData)
    })
    .then(res=>res.json())
    .then(data=>{

        // lưu local cho admin
        let list=JSON.parse(localStorage.getItem("bookings")||"[]");
        list.push(bookingData);
        localStorage.setItem("bookings",JSON.stringify(list));

        alert("🎉 Đặt lịch thành công!");

        cart=[];
        renderCart();

        document.getElementById("name").value="";
        document.getElementById("phone").value="";
        document.getElementById("date").value="";
        document.getElementById("time").value="";
    })
    .catch(()=>{
        alert("Không kết nối được máy chủ!");
    });
}
function book(){

let name=document.getElementById("name").value.trim();
let phone=document.getElementById("phone").value.trim();
let date=document.getElementById("date").value;

if(!name || !phone || !date){
alert("Vui lòng nhập đầy đủ thông tin!");
return;
}

if(!/^[0-9]{9,11}$/.test(phone)){
alert("Số điện thoại không hợp lệ!");
return;
}

if(cart.length===0){
alert("Bạn chưa chọn dịch vụ!");
return;
}

let bookingData={
name,
phone,
date,
time:new Date().toLocaleTimeString(),
services:[...cart],
total:cart.reduce((t,s)=>t+s.price,0),
arrived:false
};

// lưu local cho admin
let list=JSON.parse(localStorage.getItem("bookings")||"[]");
list.push(bookingData);
localStorage.setItem("bookings",JSON.stringify(list));

alert("🎉 Đặt lịch thành công!");

cart=[];
renderCart();

document.getElementById("name").value="";
document.getElementById("phone").value="";
document.getElementById("date").value="";
}
loadServices();
renderCart();



