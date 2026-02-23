import React from 'react';
import styled from 'styled-components';

const SectionHeading = ({ title }) => {
    return (
        <Container>
            <Hr />
            <Title>{title}</Title>
        </Container>
    );
};

export default SectionHeading;

// Styled Components
const Container = styled.div`
  display: flex;
  align-items: center;
  gap: 30px;
  margin-bottom: 50px;
`;

const Hr = styled.hr`
  width: 6px;
  height: 30px;
  border: 0;
  border-radius: 10px;
  background-color: #8a33fd;
`;

const Title = styled.h2`
  font-size: 28px;
  font-weight: 600;
  color: #333;
  letter-spacing: 0.5px;
`;
