const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Mock database of items in our marketplace
const products = [
  { id: 1, name: "Wireless Ergonomic Mouse", price: 45, category: "Electronics", tags: ["tech", "office", "gadget"] },
  { id: 2, name: "Premium Yoga Mat", price: 30, category: "Fitness", tags: ["fitness", "health", "wellness"] },
  { id: 3, name: "Sci-Fi Novel: The Stars Beyond", price: 15, category: "Books", tags: ["books", "fiction", "sci-fi"] },
  { id: 4, name: "Mechanical Keyboard (RGB)", price: 90, category: "Electronics", tags: ["tech", "gaming"] },
  { id: 5, name: "Adjustable Dumbbells Set", price: 120, category: "Fitness", tags: ["fitness", "gym", "workout"] },
  { id: 6, name: "Coding 101 Handbook", price: 25, category: "Books", tags: ["books", "education", "tech"] }
];

// Profile data for our different users
const userProfiles = {
  alex: { name: "Alex", preferences: ["fitness", "gym"] },
  sarah: { name: "Sarah", preferences: ["tech", "gaming"] },
  emma: { name: "Emma", preferences: ["books", "sci-fi"] }
};

// Route 1: Get all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Route 2: Smart AI Recommendations based on selected user
app.get('/api/recommendations', (req, res) => {
  const userId = req.query.user || 'alex'; // Default to Alex if no user specified
  const activeUser = userProfiles[userId] || userProfiles.alex;
  
  // Filter products matching user's taste tags
  const recommended = products.filter(product => 
    product.tags.some(tag => activeUser.preferences.includes(tag))
  );
  
  res.json({
    user: activeUser.name,
    recommendations: recommended
  });
});

app.listen(PORT, () => {
  console.log(`Server running smoothly on port ${PORT}`);
});