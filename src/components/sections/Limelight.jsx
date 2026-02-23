import React, { useContext, useEffect, useState } from "react";
import styled from "styled-components";
import { DataContext } from "../../context/ProductContext";
import { useNavigate } from "react-router-dom";
import SectionHeading from "../common/SectionHeading";
import ProductCard from "../common/ProductCard";

export default function Limelight() {
    const navigate = useNavigate();
    const context = useContext(DataContext);
    const [limelight, setLimelight] = useState([]);
    const { data = [], loading, error } = context;

    useEffect(() => {
        if (Array.isArray(data)) {
            const filteredProducts = data.filter((product) =>
                product.category.includes("western-wears")
            );
            setLimelight(filteredProducts.slice(0, 4));
        }
    }, [data]);

    if (loading) return null;
    if (error) return null;

    return (
        <Section>
            <SectionHeading title="In the Limelight" />
            <Grid>
                {limelight.map((product) => (
                    <ProductCard
                        key={product.id}
                        image={product.image}
                        title={product.name}
                        subtitle={`${product.brand}'s Brand`}
                        onClick={() => navigate(`/products/${product.id}`)}
                    />
                ))}
            </Grid>
        </Section>
    );
}

const Section = styled.section`
  width: 80%;
  margin: 100px auto 0;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 30px;
`;
