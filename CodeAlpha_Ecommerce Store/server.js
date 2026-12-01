const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// 9 Trendy Products across Electronics, Lifestyle, and Skincare
const products = [
    // Electronics
    { id: 1, category: "electronics", name: "iPhone 15 Pro Max (Titanium)", price: 139900, description: "Experience the power of Titanium with the A17 Pro chip and advanced camera system.", image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500" },
    { id: 2, category: "electronics", name: "Sony WH-1000XM5 Headphones", price: 29990, description: "Industry-leading noise cancellation with exceptional sound clarity and comfort.", image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500" },
    { id: 3, category: "electronics", name: "Cyberpunk Mechanical Keyboard", price: 7499, description: "Hot-swappable switches with customized dynamic RGB lighting patterns.", image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500" },
    
    // Lifestyle
    { id: 4, category: "lifestyle", name: "Minimalist Leather Backpack", price: 4500, description: "Water-resistant premium leather laptop bag designed for daily urban commute.", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500" },
    { id: 5, category: "lifestyle", name: "Stainless Steel Smart Flask", price: 1899, description: "Vacuum insulated water bottle with a smart LED touch temperature display.", image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500" },
    { id: 6, category: "lifestyle", name: "Polarized Retro Sunglasses", price: 2499, description: "Classic design with UV400 protection and lightweight durable frame.", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500" },

    // Skincare
    { id: 7, category: "skincare", name: "Vitamin C Glow Serum", price: 999, description: "Advanced skin brightening formula with hyaluronic acid for intense hydration.", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500" },
    { id: 8, category: "skincare", name: "Hydrating Ceramide Moisturizer", price: 799, description: "Deeply nourishing cream that repairs skin barrier and locks moisture for 24h.", image: "https://images.unsplash.com/photo-1608248597481-496100c8c836?w=500" },
    { id: 9, category: "skincare", name: "Organic Aloe Sunscreen SPF 50", price: 650, description: "Non-greasy, zero white cast lightweight sunscreen perfect for everyday protection.", image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=500" }
];

// All products API
app.get('/api/products', (req, res) => {
    res.json(products);
});

// Single product API (for Detail page)
app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).send('Product not found');
    res.json(product);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});