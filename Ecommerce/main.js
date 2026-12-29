const apiUrl = "https://6b32ec74bd82a1468495daa9.mockapi.io/api/v1/products";

let totalValue = 0;

window.addEventListener("DOMContentLoaded", () => {
  axios.get(apiUrl).then((res) => {
        for(let i=0;i<res.data.length;i++){
            displayProduct(res.data[i]);
        }
    }).catch((err) => console.log(err));
});


function handleFormSubmit(event) {
  event.preventDefault();

  const productDetails = {
    price: Number(event.target.price.value),
    name: event.target.productName.value,
  };

  axios.post(apiUrl, productDetails).then((res) => {
      displayProduct(res.data);
    }).catch((err) => console.log(err));

  event.target.reset();
}


function displayProduct(product) {
  const productList = document.getElementById("product-list");
  const listItem = document.createElement("li");
  listItem.textContent = `${product.price} - ${product.name}`;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete Product";
  listItem.appendChild(deleteBtn);

  productList.appendChild(listItem);

  totalValue += Number(product.price);
  updateTotal();

  deleteBtn.addEventListener("click", () => {
    axios.delete(`${apiUrl}/${product.id}`).then(() => {
        productList.removeChild(listItem);
        totalValue -= Number(product.price);
        updateTotal();
      }).catch((error) => console.log(error));
  });
}

function updateTotal() {
  document.getElementById("total-value").textContent = totalValue;
}