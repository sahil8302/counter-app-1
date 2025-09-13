let count= 0;

const button = document.querySelector('.onclick');
const countDisplay = document.querySelector('.count');




button.addEventListener('click',function (){
    count++;
    countDisplay.textContent = count;
});



