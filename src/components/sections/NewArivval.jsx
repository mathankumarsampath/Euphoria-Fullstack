import React, { useEffect, useState, useContext } from "react";
import Slider from "react-slick";
import styled from "styled-components";
import { DataContext } from "../../context/ProductContext";
import { useNavigate } from "react-router-dom";
import SectionHeading from "../common/SectionHeading";

export default function NewArivval() {
    const navigate = useNavigate();
    const context = useContext(DataContext);
    const [newarivval, setNewarivval] = useState([]);
    const { data = [], loading, error } = context;

    useEffect(() => {
        if (Array.isArray(data)) {
            const sortedProducts = [...data].sort(
                (a, b) => new Date(b.created_at) - new Date(a.created_at)
            );
            const latestProducts = sortedProducts.slice(0, 5);
            setNewarivval(latestProducts);
        }
    }, [data]);

    if (loading || error) return null;

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 4,
    prevArrow: <div style={{ fontSize: "30px", color: "black" }}></div>,
    nextArrow: <div style={{ fontSize: "30px", color: "black" }}></div>,
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 3 } },
            { breakpoint: 600, settings: { slidesToShow: 1 } },
        ],
    };

    return (
        <Section>
            <SectionHeading title="New Arrival" />
            <Slider {...settings}>
                {newarivval.map((product) => (
                    <SlideItem key={product.id} onClick={() => navigate(`/products/${product.id}`)}>
                        <ProductImage src={product.image} alt={product.name} />
                        <ProductCategory>{product.category[1] || product.category[0]}</ProductCategory>
                    </SlideItem>
                ))}
            </Slider>
        </Section>
    );
}

const Section = styled.section`
  width: 80%;
  margin: 100px auto 0;
`;

const SlideItem = styled.div`
  padding: 0 10px;
  cursor: pointer;
  outline: none;
`;

const ProductImage = styled.img`
  width: 100%;
  height: 300px;
  object-fit: cover;
  border-radius: 12px;
`;

const ProductCategory = styled.p`
  font-size: 18px;
  font-weight: 700;
  margin-top: 15px;
  color: #333;
`;
