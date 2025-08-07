import React from "react";
import { Container, Row, Col, ListGroup, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { removeFromFavorites } from "../redux/favoritesSlice";

const Favorites = () => {
  const favorites = useSelector((state) => state.favorites.companies);
  const dispatch = useDispatch();

  const handleRemove = (companyName) => {
    dispatch(removeFromFavorites(companyName));
  };

  return (
    <Container>
      <Row>
        <Col className="my-3">
          <h1 className="display-4">Favorite Companies</h1>
          {favorites.length === 0 ? (
            <p>No favorite companies added yet.</p>
          ) : (
            <ListGroup>
              {favorites.map((companyName) => (
                <ListGroup.Item
                  key={companyName}
                  className="d-flex justify-content-between align-items-center"
                >
                  <Link to={`/${companyName}`}>{companyName}</Link>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleRemove(companyName)}
                  >
                    Remove
                  </Button>
                </ListGroup.Item>
              ))}
            </ListGroup>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default Favorites;
