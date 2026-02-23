import React from "react";
import styled from "styled-components";
import SectionHeading from "../common/SectionHeading";
import profile1 from "../../assets/icons/span-1.svg";
import profile2 from "../../assets/icons/span-2.svg";
import profile3 from "../../assets/icons/span-3.svg";

export default function Feedback() {
    const reviews = [
        {
            name: "Floyd Miles",
            image: profile1,
            text: "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.",
        },
        {
            name: "Jane Cooper",
            image: profile2,
            text: "Ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat.",
        },
        {
            name: "Ronald Richards",
            image: profile3,
            text: "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.",
        },
    ];

    return (
        <SectionWrapper>
            <SectionHeading title="Feedback" />
            <Grid>
                {reviews.map((review, index) => (
                    <ReviewCard key={index}>
                        <Profile>
                            <ProfileImage src={review.image} alt={review.name} />
                            <Name>{review.name}</Name>
                        </Profile>
                        <ReviewText>{review.text}</ReviewText>
                    </ReviewCard>
                ))}
            </Grid>
        </SectionWrapper>
    );
}

const SectionWrapper = styled.section`
  width: 80%;
  margin: 100px auto 0;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin: 0 auto;
`;

const ReviewCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
  border: 1px solid #eee;
  padding: 24px;
  border-radius: 12px;
  background: #fff;
`;

const Profile = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const ProfileImage = styled.img`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
`;

const Name = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
`;

const ReviewText = styled.p`
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin: 0;
`;
