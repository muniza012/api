const container = document.querySelector(".products");
fetch("https://fakestoreapi.com/products")
  .then((response) => response.json())
  .then((data) => {
    return data.forEach((element) => {
      console.log(element);

      const productCard = document.createElement("div");
      productCard.classList.add("card");
      productCard.style.width='18rem'
      productCard.innerHTML = `
   <img src=${element.image} alt=>
  <div class='card-body'>
    <h4 class="card-title">${element.title}</h4>
<h5>${element.price}</h5>
    <p class="card-text">${element.description}</p
  `;

      container.appendChild(productCard);
    });
  });
