import React from "react";
import styled from "styled-components";
import img1 from "../../assets/images/bg-2.jpg";
import img2 from "../../assets/images/bg-3.jpg";

export default function OfferSec() {
    return (
        <Section>
            <Banner style={{ backgroundImage: `url(${img2})` }}>
                <Content>
                    <Tag>Low Price</Tag>
                    <Title>High Coziness</Title>
                    <Discount>UPTO 50% OFF</Discount>
                    <Link href="#">Explore Items</Link>
                </Content>
            </Banner>
            <Banner style={{ backgroundImage: `url(${img1})` }}>
                <Content>
                    <Tag>Beyoung presents</Tag>
                    <Title>Breezy Summer Style</Title>
                    <Discount>UPTO 50% OFF</Discount>
                    <Link href="#">Explore Items</Link>
                </Content>
            </Banner>
        </Section>
    );
}

const Section = styled.section`
  display: flex;
  gap: 30px;
  width: 80%;
  margin: 100px auto 0;
  flex-wrap: wrap;
`;

const Banner = styled.div`
  flex: 1;
  min-width: 300px;
  height: 400px;
  background-size: cover;
  background-position: center;
  border-radius: 12px;
  padding: 40px;
  display: flex;
  align-items: center;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const Content = styled.div`
  max-width: 250px;
`;

const Tag = styled.p`
  font-size: 16px;
  font-weight: 800;
  color: #3c4242;
  margin-bottom: 10px;
`;

const Title = styled.h2`
  font-size: 32px;
  font-weight: 800;
  color: #3c4242;
  line-height: 1.2;
  margin-bottom: 15px;
`;

const Discount = styled.p`
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 20px;
`;

const Link = styled.a`
  font-size: 18px;
  font-weight: 800;
  color: #3c4242;
  text-decoration: underline;
`;
