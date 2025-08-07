let ArrProducts = [
    {
        id: 1,
        title: "A classic cream-colored knit sweater",
        price: "6000000",
        Image: "Product1.jpg",
        description: "Experience ultimate comfort and timeless style with our classic knit sweater. Expertly crafted from a soft cashmere blend, this piece offers a luxurious feel against your skin. Its relaxed fit and delicate ribbed detailing provide a polished yet effortless look. A perfect wardrobe staple, ideal for layering or wearing on its own during cooler seasons.",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 2,
        title: "An elegant begie short coat",
        price: "12000000",
        Image: "Product2.jpg",
        description: "Make a statement with our timeless beige short coat, a piece designed for sophisticated elegance. Meticulously crafted in Italy from a luxurious cashmere blend, this coat offers exceptional warmth and a sumptuously soft feel. Its classic double-breasted silhouette and wide lapel collar create a modern, slouchy fit that drapes beautifully. This versatile outerwear staple is perfect for layering over your favorite outfits, adding a touch of chic to any look.",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 3,
        title: "A cozy striped cardigan",
        price: "4000000",
        Image: "Product3.jpg",
        description: "Add a touch of refined comfort to your wardrobe with our striped knit cardigan. Delicately woven from a premium merino wool and organic cotton blend, this soft and breathable layer is perfect for year-round wear. Designed with a relaxed fit and featuring elegant gold-tone button closures, it offers a subtly luxurious feel. Ethically crafted in Portugal, this versatile piece effortlessly elevates any casual or smart-casual ensemble.",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 4,
        title: "Vintage-inspired blue straight-leg jean",
        price: "14000000",
        Image: "Product4.jpg",
        description: "Step into timeless style with our classic straight-leg jeans. Crafted from durable, high-quality blue denim, these jeans are designed to be a versatile foundation for any wardrobe. Their relaxed yet flattering fit offers ultimate comfort and freedom of movement for your everyday activities. A true essential, perfect for dressing up with a blazer or keeping it casual with your favorite t-shirt.",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 5,
        title: "A chic white wrap shirt",
        price: "4000000",
        Image: "Product5.jpg",
        description: "Elevate your style with our effortlessly chic white wrap blouse. Designed in Milan, this piece is crafted from a crisp, breathable cotton blend for a structured yet comfortable fit. Its flattering wrap-style silhouette is complemented by delicate side buttons and elegant puff sleeves, adding a touch of modern femininity. This versatile top is perfect for transitioning from a professional daytime look to a sophisticated evening ensemble.",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 6,
        title: "A classic white pair of sneakers",
        price: "8000000",
        Image: "Product6.jpg",
        description: "Discover your new go-to shoe with these classic low-top sneakers. Designed in Copenhagen, they are crafted from a premium vegan leather with a durable, contrasting gum sole. The clean silhouette and padded collar ensure a comfortable and effortlessly stylish fit for all-day wear. A versatile wardrobe essential, perfect for adding a fresh and casual touch to any outfit.",
        sizes: ["S", "M", "L", "XL"]
    }
];

const body = document.querySelector("body");
const productsContainer = document.querySelector(".products");
const shopingBasket = document.querySelector(".shopingBasket");
const closeCart = document.querySelector(".close");
const producList = document.querySelector(".productList");
const quantity = document.querySelector(".quantity");
const total = document.querySelector(".totalPrice");

let checkOutList = [];



// Render the products on the homepage
function renderProducts() {
    productsContainer.innerHTML = "";
    ArrProducts.forEach((item, key) => {
        let div = document.createElement("div");
        div.classList.add("item");
        div.innerHTML = `
            <img src="img/${item.Image}" alt="${item.title}" class="product-img" style="cursor:pointer;" />
            <div class="name">${item.title}</div>
            <div class="price">${item.price} Rial</div>
            <button onclick="addToCart(${key})"> Add To Cart </button>
        `;
        // Add click event to image and name for product detail
        div.querySelector(".product-img").addEventListener('click', () => {
            localStorage.setItem('selectedProduct', JSON.stringify(item));
            window.location.href = "product-detail.html";
        });
        div.querySelector(".name").addEventListener('click', () => {
            localStorage.setItem('selectedProduct', JSON.stringify(item));
            window.location.href = "product-detail.html";
        });
        productsContainer.appendChild(div);
    });
}

shopingBasket.onclick = () => {
    body.classList.add("active");
};

closeCart.onclick = () => {
    body.classList.remove("active");
};

function addToCart(Id) {
    if (!checkOutList[Id]) {
        checkOutList[Id] = { ...ArrProducts[Id], quantity: 1 };
    } else {
        checkOutList[Id].quantity += 1;
    }
    reloadCart();
}

function reloadCart() {
    producList.innerHTML = "";
    let count = 0;
    let totalPrice = 0;
    checkOutList.forEach((item, key) => {
        if (!item) return;
        count += item.quantity;
        totalPrice += parseInt(item.price) * item.quantity;
        let li = document.createElement("li");
        li.innerHTML = `
            <img src="img/${item.Image}" alt="${item.title}" />
            <div>${item.title}</div>
            <div>${item.price} Rial</div>
            <div>
                <button onclick="changeQuantity(${key},${item.quantity - 1})">-</button>
                <div class="count">${item.quantity}</div>
                <button onclick="changeQuantity(${key},${item.quantity + 1})">+</button>
            </div>
        `;
        producList.appendChild(li);
    });
    quantity.innerHTML = count;
    total.innerHTML = `<small>Subtotal (${count} items) Rial </small>` + totalPrice;
}

function changeQuantity(key, newQuantity) {
    if (newQuantity <= 0) {
        delete checkOutList[key];
    } else {
        checkOutList[key].quantity = newQuantity;
    }
    reloadCart();
}

document.addEventListener("DOMContentLoaded", renderProducts);