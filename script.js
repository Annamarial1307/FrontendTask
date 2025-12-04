const radios=document.querySelectorAll('.radio');
const total=document.getElementById('total-price');

radios.forEach(r=>{
r.addEventListener('change',()=>{
document.querySelectorAll('.option').forEach(o=>o.classList.remove('active'));
const opt=r.closest('.option');
opt.classList.add('active');

const p=r.dataset.price;
total.textContent=`$${p}.00 USD`;
});
});
