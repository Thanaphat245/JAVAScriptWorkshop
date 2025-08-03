const currency_1 = document.getElementById('currency_1');
const currency_2 = document.getElementById('currency_2');

const amout_one = document.getElementById('amout_one');
const amout_two = document.getElementById('amout_two');

const rateText = document.getElementById('rate');
const swap = document.getElementById('btn');

currency_1.addEventListener('change', calculateMoney);
currency_2.addEventListener('change', calculateMoney);

amout_one.addEventListener('input', calculateMoney);
amout_one.addEventListener('input', calculateMoney);

swap.addEventListener('click', () => {
    const temp = currency_1.value;
    currency_1.value = currency_2.value;
    currency_2.value = temp;
    calculateMoney();
})

function calculateMoney() {
    const c_one = currency_1.value;
    const c_two = currency_2.value;
    fetch(`https://v6.exchangerate-api.com/v6/c67ab63d72587292eb1188d5/latest/${c_one}`)
        .then(res => res.json())
        .then(data => {
            const rate = data.conversion_rates[c_two];
            rateText.innerText = `1 ${c_one} = ${rate} ${c_two}`;
            amout_two.value = (amout_one.value * rate);
        })
}
calculateMoney();
