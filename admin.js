function confirmArrived(index){

    let list = JSON.parse(localStorage.getItem("bookings") || "[]");

    list[index].arrived = true;

    localStorage.setItem("bookings", JSON.stringify(list));

    alert("Đã xác nhận khách đã đến!");

    loadBookings();
}
function load(){

let list=JSON.parse(localStorage.getItem("bookings")||"[]");
let html="";

let filter=document.getElementById("filterDate").value;

let dayTotal=0;
let weekTotal=0;
let monthTotal=0;

let today=new Date();

list.forEach((b,i)=>{

let dateObj=new Date(b.date);

let sameDay = filter ? (b.date===filter) : true;

// ===== TÍNH DOANH THU =====
if(dateObj.toDateString()===today.toDateString())
dayTotal+=b.total;

let weekAgo=new Date();
weekAgo.setDate(today.getDate()-7);
if(dateObj>=weekAgo) weekTotal+=b.total;

if(dateObj.getMonth()===today.getMonth())
monthTotal+=b.total;

// ===== LỌC THEO NGÀY =====
if(!sameDay) return;

let dv=b.services.map(s=>s.name).join(", ");

let status=b.arrived
? "<span class='status-ok'>✅ Đã đến</span>"
: "<span class='status-wait'>⏳ Chưa đến</span>";

html+=`
<tr>
<td>${b.name}</td>
<td>${b.phone}</td>
<td>${b.date}</td>
<td>${b.time}</td>
<td>${dv}</td>
<td>${b.total.toLocaleString()}đ</td>
<td>${status}</td>
<td>
${!b.arrived ? `<button class="arrived" onclick="confirmArrived(${i})">✔</button>` : ""}
<button class="delete" onclick="del(${i})">Xóa</button>
</td>
</tr>
`;

});

document.getElementById("data").innerHTML=html;

// ===== HIỂN THỊ DOANH THU =====
document.getElementById("dayTotal").innerText=dayTotal.toLocaleString();
document.getElementById("weekTotal").innerText=weekTotal.toLocaleString();
document.getElementById("monthTotal").innerText=monthTotal.toLocaleString();
loadBookings();
}

