const balances = document.getElementById("balance");
const maney_plus = document.getElementById("money plus");
const maney_minus = document.getElementById("money minus");
const list = document.getElementById("list");
const form = document.getElementById("form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");


const dataTransaction = [
    { id: 1, text: "ค่าขนม", amount: -100 },
    { id: 2, text: "ค่าห้อง", amount: -3000 },
    { id: 3, text: "เงินเดือน", amount: +18000 }
]
let transaction = dataTransaction;

function init() {
    list.innerHTML = "";
    transaction.forEach(addDataToList);//การลูปข้อมูลที่มาจาก data transaction
    calculateManey();
}
function autoID() {
    return Math.floor(Math.random() * 1000000)
}
function addDataToList(transaction) {
    const symbol = transaction.amount < 0 ? '-' : '+';
    const status = transaction.amount < 0 ? 'minus' : 'plus';
    const item = document.createElement('li');
    // result = formatNumber(Math.abs(transaction.amount));ทำเเบบอาจารย์ย่อ เก็บ ไว้ ใน result
    item.classList.add(status);
    item.innerHTML = `${transaction.text}<span>${symbol}฿${formatNumber(Math.abs(transaction.amount))}</span><button class="delete-btn" onclick = "removeData(${transaction.id})">X</button>`; // noclick คือการเพิ่ม evan ตออนกด
    console.log(status);
    list.appendChild(item);
}
function calculateManey() {
    const balance = document.getElementById('balance');
    const amounts = transaction.map(transaction => transaction.amount);
    //ยอด คงเหลือ
    const total = amounts.reduce((result, item) => (result += item), 0);//result ผลจากการคำนวนเป็นค่าที่ส่งออกไป total item ตำเเหน่ง index amout  0 คือ ค่าเริ่มต้น
    //รายรับ ทำตามคลิป
    //const income = amount.filter(item => item > 0).reduce((result, item) => (result += item), 0); filter คือ เอาเเค่ค่า+จาก item>0
    //รายจ่าย ทำตามคลิป
    //const expense = amount.filter(item => item < 0).reduce((result, item) => (result += item), 0); filter คือ เอาเเค่ค่า+จาก item>0
    const total_minus = amounts.filter(item => item < 0).reduce((result, item) => (result += item), 0);
    const total_plus = amounts.filter(item => item > 0).reduce((result, item) => (result += item), 0);
    console.log(total_minus)
    balance.innerText = `฿ ${formatNumber(total)}`;
    maney_minus.innerText = `฿ ${formatNumber(Math.abs(total_minus))}`;
    maney_plus.innerText = `฿ ${formatNumber(Math.abs(total_plus))}`;
    // เเสดงผล ของอาจารย์
    //  balance.innerText = `฿` + formatNumber(total);
    //  maney_minus.innerText = `฿` + formatNumber(income);
    //  maney_plus.innerText = `฿` + formatNumber(expense);
    console.log(total);
}
function formatNumber(num) {
    return num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,');
}
// เพิ่มข้อมูลเเบบ from ด้วย addEvvent
function addTransaction(e) {
    e.preventDefault();
    if (text.value.trim() == '' || amount.value.trim() == '') {// เป็นค่าว่างรึป่าว
        alert("กรุณาป้อนข้อมูลให้ครบ");
    } else {// เป็น เช็ค type ของข้่อมูล
        const data = {
            id: autoID(),
            text: text.value,
            amount: amount.value
        }
        console.log(data);
        transaction.push(data);
        addDataToList(data);
        calculateManey();
        text.value = '';
        amount.value = '';
    }
}
function removeData(id) {//นำ id เข้ามา ทำงาน ตรงกับ ใน transtion เอาออก
    transaction = transaction.filter(transaction => transaction.id !== id);// เราดึง idที่ต้องลบมาเถียบในข้อมูลเดิม ไม่เก็บid ต้องลบ อัพเดดค่าใหม่
    init();
}
form.addEventListener('submit', addTransaction); //การเช็ค ด้วย Evenlistener ผ่านการกด submit เเล้วทำการเรียก function addTransaction
init();