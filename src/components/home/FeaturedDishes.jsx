import React from "react";
import { Card, Button, Row, Col, Container } from "react-bootstrap";
import "animate.css"; // for nice animations

const menu = {
  "Small Chops": [
    { name: "Samosa/Springrolls", price: 2.5 },
    { name: "Scotch Eggs", price: 3 },
    { name: "Sausage Roll", price: 3 },
    { name: "Meat Pie", price: 3 },
    { name: "Agidi Jollof in leaf", price: 4 },
  ],
  Soups: [
    { name: "Ogbono Soup", price: 110 },
    { name: "Oha Soup", price: 150 },
    { name: "Fisherman Soup", price: 120 },
    { name: "Eforiro", price: 108 },
  ],
  "Special Delicacy": [
    { name: "Abacha & Fried Fish", price: 120 },
    { name: "Isiewu (boneless)", price: 180 },
    { name: "Ukwa", price: 150 },
    { name: "Pepper Ponmo", price: 160 },
  ],
  Salads: [
    { name: "Nigerian Salad (small pan)", price: 70 },
    { name: "Green Garden Salad", price: 40 },
    { name: "Coleslaw Salad", price: 60 },
  ],
  Proteins: [
    { name: "Pepper Chicken", price: 90 },
    { name: "Goat Asun", price: 170 },
    { name: "Peppered Turkey", price: 100 },
    { name: "Peppered Snails", price: 300 },
  ],
  Seafood: [
    { name: "Peppered Fried Tilapia", price: 130 },
    { name: "Fresh Tilapia (Eja Tutu)", price: 250 },
    { name: "Stewed Croaker Fish", price: 135 },
  ],
  "Main Dish": [
    { name: "Smoky Jollof Rice (Small)", price: 50 },
    { name: "Fried Rice (Small)", price: 65 },
    { name: "Yam Porridge (Small)", price: 90 },
    { name: "Poundo Yam Fufu (per wrap)", price: 3.5 },
  ],
  Accompaniments: [
    { name: "Plantain Gizzard", price: 100 },
    { name: "Golden Fried Plantain (Dodo)", price: 70 },
  ],
};

const FeaturedDishes = () => {
  return (
    <Container className="my-5">
      <h2 className="text-center mb-4 animate__animated animate__fadeInDown">
        🍴 Featured Dishes
      </h2>

      {Object.entries(menu).map(([category, items], idx) => (
        <div key={idx} className="mb-5">
          <h3 className="mb-3 text-danger">{category}</h3>
          <Row>
            {items.map((dish, i) => (
              <Col md={3} sm={6} xs={12} key={i} className="mb-4">
                <Card
                  className="shadow-lg h-100 animate__animated animate__fadeInUp"
                  style={{
                    borderRadius: "15px",
                    transition: "transform 0.3s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "scale(1.05)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                >
                  <Card.Body className="d-flex flex-column justify-content-between">
                    <Card.Title>{dish.name}</Card.Title>
                    <Card.Text className="text-muted">
                      ${dish.price}
                    </Card.Text>
                    <Button variant="danger" className="mt-auto">
                      Order Now
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      ))}
    </Container>
  );
};

export default FeaturedDishes;
