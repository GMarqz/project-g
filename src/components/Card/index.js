import styled from "styled-components";

const CardContainer = styled.div`
  display: flex;
  width: 18rem;
  max-width: 100%;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border: 2px solid #000;
  border-radius: 10px;
`;

export const Card = ({ img, characterName, description, talentMaterial }) => {
  return (
    <CardContainer>
      <img src={img} alt={characterName} />
      <p>{description}</p>
      <button
        onClick={(e) =>
          console.log(
            description + talentMaterial.material + talentMaterial.boss,
          )
        }
      >
        Details
      </button>
    </CardContainer>
  );
};
