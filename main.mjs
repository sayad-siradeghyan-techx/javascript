import { increment, reset } from './counter.mjs';

const user_input = document.getElementById('form-input');
const form = document.getElementById('form')
const current_count = document.getElementById('current-count');
const inc_btn = document.getElementById('inc-btn');
const reset_btn = document.getElementById('reset-btn');
const success_msg = document.getElementById('success-msg');
const fail_msg = document.getElementById('fail-msg')

inc_btn.addEventListener('click', () => {
    current_count.innerText = increment();
});
reset_btn.addEventListener('click', () => {
    current_count.innerText = reset();
});

form.addEventListener('submit', (e) => {
    e.preventDefault(); 
    let inputLength = user_input.value.trim();
    
    if (inputLength.length >= 3) {
        fail_msg.textContent = '';
        success_msg.textContent = 'Welcome to the board!';
        success_msg.style.color = "green";
        user_input.value = "";
    } else {
        success_msg.textContent = '';
        fail_msg.textContent = "C'mon, try again";
        fail_msg.style.color = "red";
    }
});