import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { Container, Typography, Button } from "@mui/material";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <Container>
      <img src={product.image} alt={product.title} width="300" />
      <Typography variant="h4">{product.title}</Typography>
      <Typography variant="h6">{product.price}$</Typography>
      <Typography>{product.description}</Typography>
      <Button variant="contained" onClick={() => addToCart(product)}>
        Thêm vào giỏ hàng
      </Button>
    </Container>
  );
}
