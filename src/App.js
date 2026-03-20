import styled from "styled-components";
import { Card } from "./components/Card";
import { liyueCharacters } from "./db.js";

const AppContainer = styled.main`
  display: flex;
  gap: 1.5rem;
`;

function App() {
  return (
    <AppContainer>
      {liyueCharacters.map((character) => {
        return (
          <Card
            img={character.img}
            characterName={character.nome}
            description={character.descricao}
            talentMaterial={character.talent_material}
            key={`card-${character.nome}`}
          />
        );
      })}
    </AppContainer>
  );
}

export default App;
