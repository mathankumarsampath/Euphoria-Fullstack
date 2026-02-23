import React, { useContext, useEffect, useState } from "react";
import styled from "styled-components";
import { DataContext } from "../../context/ProductContext";
import { useNavigate } from "react-router-dom";
import SectionHeading from "../common/SectionHeading";
import ProductCard from "../common/ProductCard";

const MensCategory = () => {
    const navigate = useNavigate();
    const context = useContext(DataContext);
    const [menCollections, setMenCollections] = useState([]);
    const { data = [], loading, error } = context;

    useEffect(() => {
        if (Array.isArray(data)) {
            const filteredProduct = data.filter((product) =>
                product.category.includes("mens collections")
            );
            setMenCollections(filteredProduct);
        }
    }, [data]);

    if (loading) return null;
    if (error) return null;

    return (
        <Section>
            <SectionHeading title="Categories For Men" />
            <Grid>
                {menCollections.map((product) => (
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

export default MensCategory;

const Section = styled.section`
  width: 80%;
  margin: 100px auto 0;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 40px;
`;
