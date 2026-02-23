import styled from "styled-components";
import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";

import fullStar from "../../assets/icons/star.svg";
import halfStar from "../../assets/icons/half-star.png";
import unfilledStar from "../../assets/icons/star-unfill.png";
import dummyData from "../../data/dummyProducts.json";
import SectionHeading from "../common/SectionHeading";

const ProductDisplays = () => {
    const { id } = useParams();
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [selectedColor, setSelectedColor] = useState(null);
    const [activeTab, setActiveTab] = useState(1);
    const [selectedImage, setSelectedImage] = useState(null);
    const [selectedSize, setSelectedSize] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (selectedProduct) {
            setSelectedImage(selectedProduct.image);
            setSelectedColor(selectedProduct.colour?.[0]);
            setSelectedSize(null);
            setActiveTab(1);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }, [selectedProduct]);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await fetch(
                    `http://127.0.0.1:8000/api/v1/products/${id}`
                );
                if (!response.ok) throw new Error("Failed to fetch product data");
                const result = await response.json();
                setSelectedProduct(result.data);
                setSelectedImage(result.data.image);
            } catch (err) {
                console.log("Caught Error in fetch:", err);
                // Fallback to specific dummy product or first available
                const foundProduct = dummyData.data.find(p => p.id === Number(id)) || dummyData.data[0];
                if (foundProduct) {
                    setSelectedProduct(foundProduct);
                    setSelectedImage(foundProduct.image);
                    setError(null);
                }
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleAddToCart = async () => {
        const token = localStorage.getItem("authToken");
        if (!token) {
            alert("You must be logged in to add items to the cart.");
            return;
        }
        try {
            const response = await fetch(
                `http://127.0.0.1:8000/user/add-to-cart/${selectedProduct.id}/`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        color: selectedColor,
                        size: selectedSize,
                        quantity: 1,
                    }),
                }
            );
            if (response.ok) {
                const result = await response.json();
                alert(result.message || "Added to cart!");
            } else {
                const error = await response.json();
                alert(error.message || "Failed to add to cart.");
            }
        } catch (error) {
            alert("An error occurred: " + error.message);
        }
    };

    const handleBuyNow = async () => {
        const token = localStorage.getItem("authToken");
        if (!token) {
            alert("You must be logged in to buy the product.");
            return;
        }
        try {
            const response = await fetch(
                `http://127.0.0.1:8000/user/buy-now/${selectedProduct.id}/`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        color: selectedColor,
                        size: selectedSize,
                        quantity: 1,
                    }),
                }
            );
            if (response.ok) {
                const result = await response.json();
                alert(result.message || "Purchase successful!");
            } else {
                const error = await response.json();
                alert(error.message || "Failed to complete the purchase.");
            }
        } catch (error) {
            alert("An error occurred: " + error.message);
        }
    };

    const renderStars = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            if (rating >= i) stars.push(<RatingImg key={i} src={fullStar} alt="star" />);
            else if (rating >= i - 0.5) stars.push(<RatingImg key={i} src={halfStar} alt="half-star" />);
            else stars.push(<RatingImg key={i} src={unfilledStar} alt="unfilled-star" />);
        }
        return stars;
    };

    if (loading) return <p>Loading...</p>;
    if (!selectedProduct) return <p>Product not found.</p>;

    return (
        <Wrapper>
            <MainContainer>
                <ImageSection>
                    <ThumbnailContainer>
                        {selectedProduct.galleries?.map((gallery) => (
                            <ThumbnailDiv
                                key={gallery.id}
                                onClick={() => setSelectedImage(gallery.image)}
                                $isSelected={selectedImage === gallery.image}
                            >
                                <Thumbnail src={gallery.image} alt="Thumbnail" />
                            </ThumbnailDiv>
                        ))}
                    </ThumbnailContainer>
                    <MainImage src={selectedImage || selectedProduct.image} alt={selectedProduct.name} />
                </ImageSection>

                <InfoSection>
                    <Breadcrumb>{selectedProduct.category?.join(" > ")}</Breadcrumb>
                    <Title>{selectedProduct.name}</Title>
                    <StockStatus>{selectedProduct.stock > 0 ? `Available` : `Out of Stock`}</StockStatus>

                    <RatingRow>
                        <Stars>{renderStars(selectedProduct.rating)}</Stars>
                        <RatingValue>{selectedProduct.rating}</RatingValue>
                        <CommentCount>
                            <Icons src={require("../../assets/icons/message.svg").default} />
                            {selectedProduct.totalReviews} comments
                        </CommentCount>
                    </RatingRow>

                    <SelectionGroup>
                        <h3>Select Size</h3>
                        <SizeGrid>
                            {selectedProduct.size?.map(size => (
                                <SizeButton key={size} $isSelected={selectedSize === size} onClick={() => setSelectedSize(size)}>
                                    {size}
                                </SizeButton>
                            ))}
                        </SizeGrid>
                    </SelectionGroup>

                    <SelectionGroup>
                        <h3>Colours Available</h3>
                        <ColorRow>
                            {selectedProduct.colour?.map(color => (
                                <ColorBox key={color} color={color} $isSelected={selectedColor === color} onClick={() => setSelectedColor(color)} />
                            ))}
                        </ColorRow>
                    </SelectionGroup>

                    <ActionButtons>
                        <CartButton onClick={handleAddToCart}>
                            <Icons src={require("../../assets/icons/cart-1.svg").default} />
                            Add to Cart
                        </CartButton>
                        <BuyButton onClick={handleBuyNow}>Buy For ${selectedProduct.price}</BuyButton>
                    </ActionButtons>

                    <UtilityIcons>
                        <UtilityItem><Icons src={require("../../assets/icons/credit card.svg").default} /> Secure payment</UtilityItem>
                        <UtilityItem><Icons src={require("../../assets/icons/Size&Fit.svg").default} /> Size & Fit</UtilityItem>
                        <UtilityItem><Icons src={require("../../assets/icons/truck.svg").default} /> Free Shipping</UtilityItem>
                        <UtilityItem><Icons src={require("../../assets/icons/Free-Shipping&Returns.svg").default} /> Free Shipping & Returns</UtilityItem>
                    </UtilityIcons>
                </InfoSection>
            </MainContainer>

            <DescriptionSection>
                <SectionHeading title="Product Description" />
                <Tabs>
                    <Tab active={activeTab === 1} onClick={() => setActiveTab(1)}>Description</Tab>
                    <Tab active={activeTab === 2} onClick={() => setActiveTab(2)}>User comments</Tab>
                    <Tab active={activeTab === 3} onClick={() => setActiveTab(3)}>Q&A</Tab>
                </Tabs>

                {activeTab === 1 && <TabContent>{selectedProduct.description}</TabContent>}
                {activeTab === 2 && <TabContent>User comments coming soon...</TabContent>}
                {activeTab === 3 && <TabContent>Q&A content...</TabContent>}
            </DescriptionSection>
        </Wrapper>
    );
};

export default ProductDisplays;

// Styled Components
const Wrapper = styled.div` width: 90%; margin: 40px auto; `;
const MainContainer = styled.div` display: grid; grid-template-columns: 1fr 1fr; gap: 40px; @media(max-width: 900px){ grid-template-columns: 1fr; } `;
const ImageSection = styled.div` display: flex; gap: 20px; `;
const ThumbnailContainer = styled.div` display: flex; flex-direction: column; gap: 10px; `;
const ThumbnailDiv = styled.div` border: ${p => p.$isSelected ? '1px solid #000' : '1px solid #eee'}; border-radius: 4px; padding: 2px; cursor: pointer; `;
const Thumbnail = styled.img` width: 60px; height: 60px; object-fit: cover; `;
const MainImage = styled.img` flex: 1; width: 100%; height: 500px; object-fit: cover; border-radius: 8px; `;
const InfoSection = styled.div` display: flex; flex-direction: column; gap: 20px; `;
const Breadcrumb = styled.p` color: #666; font-size: 14px; `;
const Title = styled.h1` font-size: 32px; font-weight: 800; color: #333; `;
const StockStatus = styled.p` color: green; font-weight: 600; `;
const RatingRow = styled.div` display: flex; align-items: center; gap: 15px; `;
const Stars = styled.div` display: flex; gap: 2px; `;
const RatingImg = styled.img` width: 18px; `;
const RatingValue = styled.span` font-weight: 600; `;
const CommentCount = styled.div` display: flex; align-items: center; gap: 5px; color: #666; `;
const Icons = styled.img` width: 18px; height: 18px; `;
const SelectionGroup = styled.div` h3 { font-size: 16px; margin-bottom: 10px; } `;
const SizeGrid = styled.div` display: flex; gap: 10px; flex-wrap: wrap; `;
const SizeButton = styled.button` padding: 8px 16px; border: 1px solid #ddd; border-radius: 4px; background: ${p => p.$isSelected ? '#333' : 'white'}; color: ${p => p.$isSelected ? 'white' : 'black'}; cursor: pointer; `;
const ColorRow = styled.div` display: flex; gap: 10px; `;
const ColorBox = styled.div` width: 24px; height: 24px; border-radius: 50%; background: ${p => p.color}; border: ${p => p.$isSelected ? '2px solid #000' : '1px solid #eee'}; cursor: pointer; `;
const ActionButtons = styled.div` display: flex; gap: 20px; margin-top: 10px; `;
const CartButton = styled.button` flex: 1; padding: 12px; background: #8a33fc; color: white; border: none; border-radius: 8px; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 10px; cursor: pointer; `;
const BuyButton = styled.button` flex: 1; padding: 12px; background: white; border: 1px solid #333; border-radius: 8px; font-weight: 700; cursor: pointer; `;
const UtilityIcons = styled.div` display: grid; grid-template-columns: 1fr 1fr; gap: 15px; border-top: 1px solid #eee; padding-top: 20px; `;
const UtilityItem = styled.div` display: flex; align-items: center; gap: 8px; font-size: 14px; `;
const DescriptionSection = styled.div` margin-top: 60px; `;
const Tabs = styled.div` display: flex; gap: 30px; border-bottom: 1px solid #eee; margin-bottom: 20px; `;
const Tab = styled.button` background: none; border: none; padding-bottom: 10px; border-bottom: ${p => p.active ? '2px solid #8a33fc' : 'none'}; color: ${p => p.active ? '#333' : '#999'}; cursor: pointer; font-weight: 600; `;
const TabContent = styled.div` line-height: 1.6; color: #666; `;
