import React from "react";
import styled from "styled-components";
import img1 from "../../assets/images/bg-4.jpg";
import img2 from "../../assets/images/bg-5.jpg";

const Offerdiv = () => (
    <Section>
        <ContainerWrapper>
            <LeftContent style={{ backgroundImage: `url(${img1})` }}>
                <TextCard>
                    <Heading>WE MADE YOUR EVERYDAY FASHION BETTER!</Heading>
                    <Paragraph>
                        In our journey to improve everyday fashion, euphoria presents
                        EVERYDAY wear range - Comfortable & Affordable fashion 24/7
                    </Paragraph>
                    <ShopButton>Shop Now</ShopButton>
                </TextCard>
            </LeftContent>
            <RightImage style={{ backgroundImage: `url(${img2})` }} />
        </ContainerWrapper>
    </Section>
);

export default Offerdiv;

const Section = styled.section`
  width: 80%;
  margin: 100px auto 0;
`;

const ContainerWrapper = styled.div`
  display: flex;
  height: 600px;
  border-radius: 12px;
  overflow: hidden;
`;

const LeftContent = styled.div`
  flex: 1;
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  padding-left: 60px;
`;

const TextCard = styled.div`
  max-width: 450px;
  color: white;
`;

const Heading = styled.h2`
  font-size: 34px;
  font-weight: 800;
  line-height: 1.3;
  margin-bottom: 20px;
`;

const Paragraph = styled.p`
  font-size: 18px;
  font-weight: 300;
  line-height: 1.6;
  margin-bottom: 30px;
`;

const ShopButton = styled.button`
  padding: 12px 40px;
  background: white;
  border: none;
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.05);
  }
`;

const RightImage = styled.div`
  flex: 1;
  background-size: cover;
  background-position: center;
`;
