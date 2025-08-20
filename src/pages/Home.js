import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Grid, Card, CardMedia, CardContent, Typography, Button } from "@mui/material";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <Grid container spacing={2} padding={2}>
      {products.map((p) => (
        <Grid item xs={12} sm={6} md={3} key={p.id}>
          <Card>
            <CardMedia component="img" height="200" image={p.image} />
            <CardContent>
              <Typography variant="h6">{p.title}</Typography>
              <Typography>{p.price}$</Typography>
              <Button component={Link} to={`/products/${p.id}`} variant="outlined">
                Xem chi tiết
              </Button>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
