const productsContainer = document.getElementById("products-container");
let allProducts = [];

let cart = [];

async function getProducts() {
     // if(response.ok)
    try {
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) {
      throw new Error("Failed");  }
      
      const products = await response.json();
       allProducts = products;
       showProducts(products);
    //    displayProducts(products);
     }
     catch (error) { console.log("Error:",error); }
     
     }


function showProducts(products){
 productsContainer.innerHTML = "";

    products.forEach(product => {
     productsContainer.innerHTML += `
       <div class="product-card">
        <img
         src="${product.image}"
         alt="${product.title}"
          >

         <h3>  ${product.title} </h3>

         <p class="category">${product.category}  </p>

         <p> ${product.rating.rate} </p>

         <p class="price"> $${product.price} </p>

         <button onclick="addToCart(${product.id})">Add to Cart </button>

          </div>

        `;
}); 
}
function applyFilters(){

    const categories = document.getElementById("category").value;
    const minprice = document.getElementById("min-price").value;
    const maxprice = document.getElementById("max-price").value;
    const sorting = document.getElementById("sort").value;
    const searching = document.getElementById("search-input").value.toLowerCase();
    
     let filterproduct = allProducts.filter(product => {
      const matchingcategories = categories === "" || product.category === categories ;
      const matchingminprice  = minprice  === "" || product.price >= Number(minprice ) ;  //"">check if it empty OR whether the product price is above the minimum.
      const matchingmaxprice = maxprice  === "" || product.price <= Number(maxprice ) ;
      const matchingsearch =  product.title.toLowerCase().includes(searching);  // error
            //==> 
        return ( matchingcategories  && matchingminprice &&  matchingmaxprice && matchingsearch);
        }); 

      if (sorting==="price-asc"){ 
        filterproduct.sort((a, b) => a.price - b.price);
    }
     else if (sorting==="price-desc"){ 
        filterproduct.sort((a, b) => b.price - a.price);
    }
     else if (sorting === "rate") {
        filterproduct.sort((a, b) => b.rating.rate - a.rating.rate );
     } 
     else if (sorting === "name-asc") {
         filterproduct.sort( (a, b) =>a.title.localeCompare(b.title) );
     }
       else if (sorting === "name-desc") {
        filterproduct.sort( (a, b) => b.title.localeCompare(a.title)  );

    }

   showProducts(filterproduct);
   displayproducts(products)
   }

function displayproducts(products){
    const button = document.getElementById("applyfilters");
    button.addEventListener("click",function(){
        applyfilters(products)
    });
}

function addToCart(productId){
    const product = allProducts.find(
        product => product.id === productId );
    if(product){
        cart.push(product);
        displayCart()
    }
}
    //else{console.log("empty cart")}

function removeFromCart(index) {

    cart.splice(index, 1);

    displayCart();
}
    function displayCart(){
        const cartproduct = document.getElementById("cart-items");
        const totalquantity = document.getElementById("total-quantity");
        const totalprice = document.getElementById("total-price");

        cartproduct.innerHTML="";

        cart.forEach((product,index )=>{
            cartproduct.innerHTML+= `

            <li> ${product.title} - $${product.price} 
         <button onclick="removeFromCart(${index})">RemoveItem</button>
           </li>
            `;
             });
//!!!!!!!!!!!!
             totalquantity.textContent = cart.length;

             const total = cart.reduce (
                (sum,product)=>sum + product.price, 0);
                totalprice.textContent =total.toFixed(2);
             }


          const applyfilterbtn = document.getElementById("applyfilters");
        applyfilterbtn.addEventListener("click",applyFilters);
         const sortselect = document.getElementById("sort");
          sortselect.addEventListener("change",applyFilters);
    
      getProducts();
            
        //1->   //display al cart 
        //2->  // lma tdosi 3la al product tft7lk al des w al b'e
        //3-> //filters mazbota bs msh sha8ala

        //////////////////////////////////////////////////////
        //Crud 
