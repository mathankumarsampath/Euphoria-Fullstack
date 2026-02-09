import React, { useState } from "react";
import axios from "axios";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import bgImage from "../assets/images/bg-2.jpg";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const validateForm = () => {
    if (!username || !email || !password) {
      setErrorMessage("All fields are required.");
      return false;
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      setErrorMessage("Please enter a valid email.");
      return false;
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(password)) {
      setErrorMessage(
        "Password must be at least 8 characters, with 1 uppercase letter and 1 number."
      );
      return false;
    }

    setErrorMessage("");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/auth/signup/",
        { username, email, password }
      );

      const { access, refresh } = response.data.tokens;

      localStorage.setItem("authToken", access);
      localStorage.setItem("refreshToken", refresh);
      localStorage.setItem("username", username);

      console.log("Signup successful:", response.data);
      navigate('/');
    } catch (error) {
      console.error("Signup error:", error.response?.data);
      setErrorMessage(error.response?.data?.message || "Registration failed.");
    }
  };

  const handleLoginClick = () => {
    navigate("/login");
  };

  return (
    <PageContainer>
      <SplitLayout>
        {/* Left Side - Marketing/Brand */}
        <BrandSection>
          <LogoText>EUPHORIA.</LogoText>
          <HeroHeadline>
            JOIN THE <br />
            <Highlight>REVOLUTION</Highlight> <br />
            TODAY.
          </HeroHeadline>
          <SubText>
            Create an account to start exploring exclusive collections and deals.
          </SubText>
          <VisualPlaceholder />
        </BrandSection>

        {/* Right Side - Auth Form */}
        <FormSection>
          <AuthCard>
            <CardHeader>
              <CardTitle>Create an account</CardTitle>
              <CardSubtitle>Start your journey with us.</CardSubtitle>
            </CardHeader>

            <Form onSubmit={handleSubmit}>
              <InputGroup>
                <Label>Username</Label>
                <StyledInput
                  type="text"
                  placeholder="Choose a username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </InputGroup>

              <InputGroup>
                <Label>Email</Label>
                <StyledInput
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </InputGroup>

              <InputGroup>
                <Label>Password</Label>
                <StyledInput
                  type="password"
                  placeholder="Create a strong password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </InputGroup>

              {errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}

              <PrimaryButton type="submit">Sign Up</PrimaryButton>
            </Form>

            <Divider>
              <span>Already have an account?</span>
            </Divider>

            <SecondaryButton type="button" onClick={handleLoginClick}>
              Log in instead
            </SecondaryButton>
          </AuthCard>
        </FormSection>
      </SplitLayout>
    </PageContainer>
  );
};

export default Signup;

// --- Styled Components ---

const PageContainer = styled.div`
  min-height: 100vh;
  width: 100%;
  background-color: #F3F4F6;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Inter', sans-serif;
  padding: 20px;
  box-sizing: border-box;

  @media (max-width: 480px) {
    padding: 10px;
  }
`;

const SplitLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 100%;
  max-width: 1200px;
  min-height: 400px; /* Reduced to prevent unnecessary scrolling */
  background-color: #FFFFFF;
  border-radius: 30px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.05);

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    min-height: auto;
    border-radius: 20px;
  }
`;

const BrandSection = styled.div`
  background-color: #F9FAFB;
  padding: 60px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  
  @media (max-width: 900px) {
    padding: 40px;
    display: none;
  }
`;

const LogoText = styled.h1`
  font-size: 24px;
  font-weight: 800;
  letter-spacing: 1px;
  margin-bottom: 60px;
  color: #111827;
`;

const HeroHeadline = styled.h2`
  font-size: 48px;
  font-weight: 800;
  line-height: 1.1;
  color: #111827;
  margin-bottom: 24px;
`;

const Highlight = styled.span`
  position: relative;
  z-index: 1;
  
  &::after {
    content: '';
    position: absolute;
    bottom: 5px;
    left: 0;
    width: 100%;
    height: 15px;
    background-color: #D2F47E;
    z-index: -1;
    border-radius: 4px;
  }
`;

const SubText = styled.p`
  font-size: 16px;
  color: #6B7280;
  max-width: 400px;
  line-height: 1.6;
`;

const VisualPlaceholder = styled.div`
  margin-top: 40px;
  flex-grow: 1;
  background-image: url(${bgImage});
  background-size: cover;
  background-position: center;
  border-radius: 20px;
  min-height: 300px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
`;

const FormSection = styled.div`
  padding: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #FFFFFF;

  @media (max-width: 900px) {
    padding: 40px 20px;
  }
`;

const AuthCard = styled.div`
  width: 100%;
  max-width: 400px;
`;

const CardHeader = styled.div`
  text-align: center;
  margin-bottom: 40px;
`;

const CardTitle = styled.h3`
  font-size: 28px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 8px;
`;

const CardSubtitle = styled.p`
  color: #6B7280;
  font-size: 14px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: #374151;
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 14px 16px;
  background-color: #F9FAFB;
  border: 1px solid #E5E7EB;
  border-radius: 12px;
  font-size: 14px;
  transition: all 0.2s;
  box-sizing: border-box;

  &:focus {
    outline: none;
    background-color: #FFFFFF;
    border-color: #D2F47E;
    box-shadow: 0 0 0 3px rgba(210, 244, 126, 0.3);
  }
`;

const PrimaryButton = styled.button`
  width: 100%;
  padding: 16px;
  background-color: #D2F47E;
  color: #000000;
  font-weight: 600;
  font-size: 16px;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: transform 0.1s, filter 0.2s;
  margin-top: 10px;

  &:hover {
    filter: brightness(0.95);
  }
  
  &:active {
    transform: scale(0.98);
  }
`;

const SecondaryButton = styled.button`
  width: 100%;
  padding: 16px;
  background-color: transparent;
  color: #374151;
  font-weight: 600;
  font-size: 14px;
  border: 1px solid #E5E7EB;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: #D1D5DB;
    background-color: #F9FAFB;
  }
`;

const Divider = styled.div`
  display: flex;
  align-items: center;
  text-align: center;
  margin: 24px 0;
  color: #9CA3AF;
  font-size: 12px;

  &::before,
  &::after {
    content: '';
    flex: 1;
    border-bottom: 1px solid #E5E7EB;
  }

  span {
    padding: 0 10px;
  }
`;

const ErrorMessage = styled.p`
  color: #EF4444;
  font-size: 13px;
  text-align: center;
  background-color: #FEE2E2;
  padding: 8px;
  border-radius: 8px;
`;
