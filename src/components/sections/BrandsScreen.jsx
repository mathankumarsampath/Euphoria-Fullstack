import React from "react";
import styled from "styled-components";
import nikeImg from "../../assets/images/nike.jpg";
import hmImg from "../../assets/images/H&M.jpg";
import levisImg from "../../assets/images/levis.jpg";
import uspaImg from "../../assets/images/USPA.jpg";
import pumaImg from "../../assets/images/puma.jpg";

export default function BrandsScreen() {
    const brands = [
        { src: nikeImg, alt: "Nike" },
        { src: hmImg, alt: "H&M" },
        { src: levisImg, alt: "Levis" },
        { src: uspaImg, alt: "USPA" },
        { src: pumaImg, alt: "Puma" },
    ];

    return (
        <Section>
            <Header>
                <h1>Top Brands Deal</h1>
                <p>
                    Up To <span>60%</span> off on brands
                </p>
            </Header>
            <BrandList>
                <ul>
                    {brands.map((brand, index) => (
                        <li key={index}>
                            <img src={brand.src} alt={brand.alt} />
                        </li>
                    ))}
                </ul>
            </BrandList>
        </Section>
    );
}

// Styled Components
const Section = styled.section`
  padding: 3rem 0.5rem;
  background-color: #323232;
  width: 80%;
  margin: 100px auto 0;
  border-radius: 12px;
`;

const Header = styled.div`
  text-align: center;

  h1 {
    font-size: 50px;
    font-weight: 800;
    color: #fff;
    line-height: 49px;
    margin-top: 25px;
  }

  p {
    font-size: 22px;
    font-weight: 400;
    color: #fff;
    margin-top: 40px;
    span {
      color: #FBD103;
      font-weight: 700;
    }
  }
`;

const BrandList = styled.div`
  ul {
    display: flex;
    justify-content: space-around;
    list-style-type: none;
    padding: 0;
    margin-top: 65px;
    flex-wrap: wrap;
    gap: 20px;
  }

  li {
    min-width: 160px;
    max-width: 175px;
    min-height: 77px;
    background-color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    border-radius: 12px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease;

    &:hover {
      transform: scale(1.1);
    }
    img {
      width: 100%;
      height: auto;
      border-radius: 5px;
    }
  }
`;
