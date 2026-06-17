let cartCount = 0;

const cartButtons = document.querySelectorAll('.cart-btn');
const cartDisplay = document.getElementById('cart-count');

cartButtons.forEach(button => {
  button.addEventListener('click', function() {
    cartCount++;
    cartDisplay.innerText = cartCount;
    this.innerText = 'Added ✓';
    this.style.background = 'linear-gradient(135deg, #28a745, #20c997)';
  });
});

function submitForm() {
  const name = document.getElementById('name').value;
  if(name) {
    alert('Thank you ' + name + '! We will get back to you soon 😊');
  } else {
    alert('Please fill in your name!');
  }
}

document.querySelector('.shop-now-btn').addEventListener('click', function() {
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
});