import Card from './components/Card/Card';
import AdvancedCard from './components/AdvancedCard/AdvancedCard';

function App() {
  return (
    <>
      <Card className="my-card">
        <Card.Header className="my-card-header">Header</Card.Header>
        <Card.Body className="my-card-body">This is the body of the card.</Card.Body>
        <Card.Footer className="my-card-footer">Footer</Card.Footer>
      </Card>

      <AdvancedCard className="my-advanced-card" isExpandable>
        <AdvancedCard.Header className="my-advanced-card-header">Advanced Header</AdvancedCard.Header>
        <AdvancedCard.Body className="my-advanced-card-body">This is the body of the advanced card.</AdvancedCard.Body>
        <AdvancedCard.Footer className="my-advanced-card-footer">Advanced Footer</AdvancedCard.Footer>
      </AdvancedCard>
    </>
  );
}

export default App;