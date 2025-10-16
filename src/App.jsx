import Account from "./Components/Account";
import { Aside } from "./Components/Aside";
import Card from "./Components/Card";
import { Container } from "./Components/Container";
import { DailyBudget } from "./Components/DailyBudget";
import { Main } from "./Components/Main";
import { SavingStatus } from "./Components/SavingStatus";
import { SearchInput } from "./Components/SearchInput";
import Transitions from "./Components/Transitions";
import { Typography } from "./Components/Typography";

function App() {
  return (
    <Container>
      <Aside />
      <Main>
        <SearchInput />
        <div className="my-[20px]">
          <Typography variant="h1">
            <h1>Olá Tatiana!</h1>
          </Typography>
          <Typography>
            <p>Que tal olhar suas finanças hoje?</p>
          </Typography>
        </div>
        <section className="grid grid-cols-2 itens-stretch gap-6">
          <Card>
            <Card.Header>Orçamento diário</Card.Header>
            <Card.Body>
              <DailyBudget value={200} />
            </Card.Body>
          </Card>
          <Card>
            <Card.Header>Progresso da meta financeira</Card.Header>
            <Card.Body>
              <SavingStatus />
            </Card.Body>
          </Card>
          <Card>
            <Card.Header>Movimentação financeira</Card.Header>
            <Card.Body>
              <Transitions/>
            </Card.Body>
          </Card>
          <Card>
            <Card.Header>Minhas contas</Card.Header>
            <Card.Body>
              <Account/>
            </Card.Body>
          </Card>
        </section>
      </Main>
    </Container>
  );
}

export default App;
