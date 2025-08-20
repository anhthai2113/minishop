import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Container, Typography, List, ListItem } from "@mui/material";

export default function Cart() {
  const { cart, total } = useContext(CartContext);

  return (
    <Container>
      <h2>Giỏ hàng</h2>
      <List>
        {cart.map((item, index) => (
          <ListItem key={index}>
            {item.title} - {item.price}$
          </ListItem>
        ))}
      </List>
      <Typography variant="h6">Tổng tiền: {total}$</Typography>
    </Container>
  );
}
