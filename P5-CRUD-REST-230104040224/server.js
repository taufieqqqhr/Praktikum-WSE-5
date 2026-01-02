const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let products = [];
let currentId = 1;

//POST
app.post('/products', (req, res) => {
  const { name, price, stock } = req.body;

  if (!name || !price || !stock) {
    return res.status(400).json({
      status: "error",
      message: "Data tidak lengkap"
    });
  }

  const newProduct = {
    id: currentId++,
    name,
    price,
    stock
  };

  products.push(newProduct);

  res.status(201).json({
    status: "success",
    data: newProduct,
    message: "Produk berhasil ditambahkan"
  });
});

//GET ALL
app.get('/products', (req, res) => {
  res.status(200).json({
    status: "success",
    data: products,
    message: "Daftar produk"
  });
});

//GET ID
app.get('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({
      status: "error",
      message: "Produk tidak ditemukan"
    });
  }

  res.status(200).json({
    status: "success",
    data: product,
    message: "Detail produk"
  });
});

//PUT
app.put('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({
      status: "error",
      message: "Produk tidak ditemukan"
    });
  }

  const { name, price, stock } = req.body;

  product.name = name ?? product.name;
  product.price = price ?? product.price;
  product.stock = stock ?? product.stock;

  res.status(200).json({
    status: "success",
    data: product,
    message: "Produk berhasil diperbarui"
  });
});

//DELETE
app.delete('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({
      status: "error",
      message: "Produk tidak ditemukan"
    });
  }

  products.splice(index, 1);

  res.status(200).json({
    status: "success",
    message: "Produk berhasil dihapus"
  });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
