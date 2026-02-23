import React, { useContext, useEffect, useState } from "react";
import styled from "styled-components";
import { DataContext } from "../../context/ProductContext";
import { useNavigate } from "react-router-dom";
import SectionHeading from "../common/SectionHeading";
import ProductCard from "../common/ProductCard";

const WomensCategory = () => {
    const navigate = useNavigate();
    const context = useContext(DataContext);
    const [womenCollections, setWomenCollections] = useState([]);
    const { data = [], loading, error } = context;

    useEffect(() => {
        if (Array.isArray(data)) {
            const filteredProduct = data.filter((product) =>
                product.category.includes("womens collections")
            );
            setWomenCollections(filteredProduct);
        }
    }, [data]);

    if (loading || error) return null;

    return (
        <Section>
            <SectionHeading title="Categories For Women" />
            <Grid>
                {womenCollections.map((product) => (
                    <ProductCard
                        key={product.id}
                        image={product.image}
                        title={product.name}
                        subtitle="Explore Now!"
                        showArrow={true}
                        onClick={() => navigate(`/products/${product.id}`)}
                    />
                ))}
            </Grid>
        </Section>
    );
};

export default WomensCategory;

const Section = styled.section`
  width: 80%;
  margin: 100px auto 0;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 40px;
`;
