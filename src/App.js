import logo from './logo.svg';
import './App.css';
import Button from './Button';

function App() {
  const users = [{
    name: 'Rahul',
    id: 1
  }, {
    name: 'Chinmaya',
    id: 2
  }];

  return (
    <div className="App">
      <h1>My first react app</h1>
      <ul className='users'>
        {
          users.map((user) =>
            <li key={user.id} className='user-name'>
              {user.name}
            </li>
          )
        }
      </ul>
      <Button />
    </div>
  );
}

export default App;
