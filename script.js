const totalEl = document.getElementById('total-amount');
const totalBox = document.getElementById('total-box');
const itemEl = document.getElementById('gaman-item');
const priceEl = document.getElementById('gaman-price');
const addBtn = document.getElementById('add-btn');
const wasteBtn = document.getElementById('waste-btn');
const listEl = document.getElementById('history-list');
const clearBtn = document.getElementById('clear-btn');
const splash = document.getElementById('splash');

// 🌟 起動時の1秒演出（1000ミリ秒後にスプラッシュ画面を消す）
window.addEventListener('load', () => {
    setTimeout(() => {
        splash.style.opacity = '0';
        setTimeout(() => splash.style.display = 'none', 500);
    }, 1000);
});

let total = parseInt(localStorage.getItem('gamanTotal2')) || 0;
let logs = JSON.parse(localStorage.getItem('gamanLogs2')) || [];

function update() {
    totalEl.innerText = `¥${total.toLocaleString()}`;
    
    listEl.innerHTML = logs.map(l => {
        const isWaste = l.type === 'waste';
        return `<li class="${isWaste ? 'item-waste' : ''}">
            <span>${isWaste ? '【敗北】' : '【我慢】'}${l.item}</span>
            <span>${isWaste ? '-' : '+'}¥${l.price.toLocaleString()}</span>
        </li>`;
    }).join('');
    
    localStorage.setItem('gamanTotal2', total);
    localStorage.setItem('gamanLogs2', JSON.stringify(logs));

    // 🌟 数字のピコーン演出（クラスをつけ外ししてアニメーションさせる）
    totalBox.classList.add('bounce-animation');
    setTimeout(() => totalBox.classList.remove('bounce-animation'), 300);
}

// 我慢したボタン（プラス）
addBtn.addEventListener('click', () => {
    const price = parseInt(priceEl.value);
    if (!itemEl.value || !price) return alert('入力してね！');
    total += price;
    logs.unshift({ item: itemEl.value, price: price, type: 'gaman' }); // 新しいのを上に
    itemEl.value = ''; priceEl.value = '';
    update();
});

// 🌟 買っちゃったボタン（マイナス）
wasteBtn.addEventListener('click', () => {
    const price = parseInt(priceEl.value);
    if (!itemEl.value || !price) return alert('入力してね！');
    total -= price; // 貯金から引く
    logs.unshift({ item: itemEl.value, price: price, type: 'waste' });
    itemEl.value = ''; priceEl.value = '';
    update();
});

clearBtn.addEventListener('click', () => {
    if(confirm('リセットする？')) { total = 0; logs = []; update(); }
});

update();