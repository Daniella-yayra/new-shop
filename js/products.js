const PRODUCTS = [
    {id: 1, name: "Handfan", price: 150, 
        hue: 24, featured: true, description: "Hand-held fan.", image: "images/Handfan.jpg"}, 
    { id: 2,  name: "Shirt",  category: "For men",  price: GH122,  
        hue: 140, featured: false, description: "Set of three, durable.", image: "images/Shirt-Collection.jpg" },
    { id: 4,  name: "Wrist watch",    category: "For both males and females",  price: GHC500,  
     hue:24, featured: false, description: "Every color and type.", image: "images/Wrist-watch.jpg"},
    { id: 5,  name: "Ladies bag",   category: "Females",   price: GHC1000, 
                 hue: 10,  featured: true,  description: "A set of three.", image: "images/Birkin-bags.jpg" },
     { id: 6,  name: "wallet",   category: "Men",   price: GHC120,
                     hue: 45,  featured: false, description: "Leather.", image: "images/Wallet.jpg" },
    { id: 7,  name: "Belt",        category: "Men",   price: GHC104,
                          hue: 38,  featured: false, description: "Leather.", image: "images/belt.jpg" },
    { id: 8,  name: "Soy Wax Candle",       category: "Living",   price: 26, 
                             hue: 330, featured: true,  description: "Fig & cedar scent, 45 hour burn time.", image: "images/candles.jpg" },
  { id: 9,  name: "Notebook and a pen",    category: "Writing",     price: GHC129, 
                                 hue: 190, featured: false, description: "Wooden notebook and a pen.", image: "images/diary.jpg" },
 { id: 10, name: "Handwritten card",     category: "Note",     price: GHC19,  
                                    hue: 260, featured: false, description: "Written for the ocasion.", image: "images/hadndwritten-card.jpg" },
 { id: 11, name: "chocolate",      category: "Sweet",     price: GHC50, 
                                         hue: 90,  featured: false, description: "Buffet of chocolate.", image: "images/chocolate.jpg" },
{ id: 12, name: "Picture frame",   category: "Photo",  price: GHC500, 
                                             hue: 16,  featured: false, description: "Three picture frames of what you want.", image: "images/picture.jpg" },
    { id: 13, name: "perfume",   category: "Body",   price: GHC1500, 
                                                 hue: 50,  featured: true,  description: "Long lasting perfumes.", image: "images/Luxury-Perfume-Collections.jpg"}, 
 { id: 14, name: "jewellery",        category: "Wrist",   price: GHC150, 
                                                     hue: 110, featured: false, description: "Both genders.", image: "images/Jewllery.jpg"},
    { id: 14, name: "Teddy bear",        category: "Body",   price: GHC250, 
                                                     hue: 110, featured: false, description: "For girls.", image: "images/Teddy-bear.jpg"
                                                    },
                                                ];
                                             
                                                const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))]; 

                                                function formatPrice(n) {
                                                      return "$" + n.toFixed(2); 
                                                    } // Builds the image area for a product card (real image or placeholder).
                                                    //  function productMedia(p) { 
                                                    //  if (p.image) {  
                                                    //   return `<img src="${p.image}" alt="${p.name}" loading="lazy">`; 
                                                    //  } 
                                                     return `<div class="placeholder" style="--h:${p.hue}" aria
                                                     hidden="true">${p.name.charAt(0)}</div>`;

                                                      function productCard(p) { 
                                                         return `  
                                                           <article class="card">  
                                                               <div class="card-media">${productMedia(p)}</div> 
                                                                    <div class="card-body"> 
                                                                           <p class="card-cat">${p.category}</p>  
                                                                                 <h3 class="card-title">${p.name}</h3>  
                                                                                       <p class="card-desc">${p.description}</p>  
                                                                                             <div class="card-foot">       
                                                                                                <span class="price">${formatPrice(p.price)}</span>     
                                                                                                     <button class="btn btn-small" data-add="${p.id}">Add to cart</button>   
                                                                                                          </div> 
                                                                                                               </div>  
                                                                                                               </article>`;
                                                                                                             }