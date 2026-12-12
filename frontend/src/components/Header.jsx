
import React, { useState } from "react";
import { Link } from "react-router-dom";

import { Container, Row, Col, Form, Button, Nav } from "react-bootstrap";

import {
    FaUser,
    FaHeart,
    FaShoppingCart
} from "react-icons/fa";

import { FiChevronDown } from "react-icons/fi";

import "./ui/Header.css";

function Header() {

    const [search, setSearch] = useState("");

    const handleSearch = (e) => {
        e.preventDefault();
        console.log(search);
    };

    return (
        <>
            <div className="top-header">
                <Container>
                    <Row className="align-items-center">

                        <Col md={6}>
                            <p className="top-header-text">
                                ORDER ONLINE OR CALL US (1800) 000 8808
                            </p>
                        </Col>

                        <Col md={6}>
                            <div className="top-header-right">
                                <Link to="/account">
                                    <FaUser />
                                </Link>

                                <Link to="/wishlist" className="wishlist-link">
                                    <FaHeart />
                                    <span>WISHLIST</span>
                                </Link>

                                <div className="currency">
                                    USD <FiChevronDown />
                                </div>
                            </div>
                        </Col>

                    </Row>
                </Container>
            </div>

            <div className="middle-header">
                <Container>
                    <Row className="align-items-center">

                        <Col lg={2} md={2} xs={2}>
                            <Link to="/" className="header-logo">
                                O
                            </Link>
                        </Col>

                        <Col lg={8} md={7} xs={7}>
                            <Form
                                className="header-search"
                                onSubmit={handleSearch}
                            >
                                <Form.Control
                                    type="text"
                                    placeholder="Search"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />

                                <Button type="submit">
                                    SEARCH
                                </Button>
                            </Form>
                        </Col>

                        <Col lg={2} md={3} xs={3}>
                            <Link to="/cart" className="header-cart">
                                <FaShoppingCart />
                                <strong>MY CART:</strong>
                                <span>0 item(s)</span>
                            </Link>
                        </Col>

                    </Row>
                </Container>
            </div>

            <div className="bottom-header">
                <Container>
                    <Nav className="header-navigation">

                        <Nav.Link as={Link} to="/" className="active">
                            HOME
                        </Nav.Link>

                        <Nav.Link as={Link} to="/collection">
                            COLLECTION
                        </Nav.Link>

                        <Nav.Link as={Link} to="/catalog">
                            CATALOG
                        </Nav.Link>

                        <Nav.Link as={Link} to="/sale">
                            SALE
                        </Nav.Link>

                        <Nav.Link as={Link} to="/blog">
                            BLOG
                        </Nav.Link>

                        <Nav.Link as={Link} to="/about">
                            ABOUT US
                        </Nav.Link>

                    </Nav>
                </Container>
            </div>
        </>
    );
}

export default Header;
