import React from 'react';
import styled from 'styled-components';
import arrowIcon from '../../assets/icons/arrow-right.svg'; // Ensure this path is correct after move

const ProductCard = ({ image, title, subtitle, onClick, showArrow = false }) => {
    return (
        <CardContainer onClick={onClick}>
            <ImageWrapper>
                <CardImage src={image} alt={title} />
            </ImageWrapper>

            <ContentWrapper>
                <TextContent>
                    <CardTitle>{title}</CardTitle>
                    {subtitle && <CardSubtitle>{subtitle}</CardSubtitle>}
                </TextContent>

                {showArrow && (
                    <ArrowIcon src={arrowIcon} alt="Go" />
                )}
            </ContentWrapper>
        </CardContainer>
    );
};

export default ProductCard;

// Styled Components
const CardContainer = styled.div`
  cursor: pointer;
  transition: transform 0.2s ease-in-out;
  width: 100%;
  max-width: 280px;

  &:hover {
    transform: translateY(-5px);
  }
`;

const ImageWrapper = styled.div`
  overflow: hidden;
  border-radius: 12px;
  margin-bottom: 12px;
`;

const CardImage = styled.img`
  width: 100%;
  height: 320px;
  object-fit: cover;
  display: block;
`;

const ContentWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const TextContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const CardTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0;
`;

const CardSubtitle = styled.p`
  font-size: 14px;
  color: #777;
  margin: 0;
`;

const ArrowIcon = styled.img`
  width: 18px;
  height: 18px;
`;
