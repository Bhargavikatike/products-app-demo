import './App.css';
import Products from "./components/Products";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold text-center mb-10">
        Products Page
      </h1>

      {/* Render Products component */}
      <Products />
    </div>
  );
}

export default App;