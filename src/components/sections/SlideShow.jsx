import React from "react";
import styled from "styled-components";
import { Slide } from "react-slideshow-image";
import "react-slideshow-image/dist/styles.css";

import img1 from "../../assets/images/bg-1.jpg";
import img2 from "../../assets/images/bg-2.jpg";
import img3 from "../../assets/images/bg-3.jpg";

const slideImages = [
    { url: img1, title: "Summer Value Pack", category: "T-shirt / Tops" },
    { url: img2, title: "Summer Value Pack", category: "T-shirt / Tops" },
    { url: img3, title: "Summer Value Pack", category: "T-shirt / Tops" },
];

export default function SlideShow() {
    return (
        <Section>
            <Slide indicators={true} duration={4000}>
                {slideImages.map((slide, index) => (
                    <div key={index}>
                        <SlideContent style={{ backgroundImage: `url(${slide.url})` }}>
                            <TextOverlay>
                                <Category>{slide.category}</Category>
                                <Title>{slide.title.split(' ').slice(0, 2).join(' ')} <br /> {slide.title.split(' ').slice(2).join(' ')}</Title>
                                <Description>cool / colorful / comfy</Description>
                                <ShopButton>Shop Now</ShopButton>
                            </TextOverlay>
                        </SlideContent>
                    </div>
                ))}
            </Slide>
        </Section>
    );
}

const Section = styled.section`
  width: 100%;
  height: 90vh;
`;

const SlideContent = styled.div`
  height: 90vh;
  background-size: cover;
  background-position: center;
  color: white;
  display: flex;
  align-items: center;
`;

const TextOverlay = styled.div`
  padding: 0 10%;
`;

const Category = styled.p`
  font-size: 32px;
  font-weight: 500;
  margin-bottom: 20px;
`;

const Title = styled.h1`
  font-size: 80px;
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 20px;
  @media (max-width: 768px) {
    font-size: 50px;
  }
`;

const Description = styled.p`
  font-size: 24px;
  font-weight: 500;
  margin-bottom: 30px;
`;

const ShopButton = styled.button`
  padding: 16px 60px;
  background: white;
  color: #3c4242;
  border: none;
  border-radius: 8px;
  font-size: 20px;
  font-weight: 700;
  cursor: pointer;
  
  &:hover {
    background: #8a33fd;
    color: white;
  }
`;
