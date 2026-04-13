import AddTask from './components/AddTask';
import ListTask from './components/ListTask';

function App() {
  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center' }}>✅ My ToDo App (Redux)</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}

export default App;