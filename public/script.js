async function fetchPizzas() {
  const res = await fetch('/api/products');
  const data = await res.json();
  const menu = document.getElementById('menuGrid');
  menu.innerHTML = '';

  data.forEach((pizza, index) => {
    const div = document.createElement('div');
    div.className = 'menu-item';
    div.innerHTML = `
      <img src="images/pizza${index + 1}.jpg" alt="${pizza.name}" />
      <h3>${pizza.name}</h3>
      <p>${pizza.description}</p>
      <strong>₹${pizza.price}</strong>
    `;
    menu.appendChild(div);
  });
}
