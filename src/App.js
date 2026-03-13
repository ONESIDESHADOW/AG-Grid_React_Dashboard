import "./App.css";
import Dashboard from "./components/Dashboard";

import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";

ModuleRegistry.registerModules([AllCommunityModule]);

function App() {
  return (
    <div className="App">
      <Dashboard />
    </div>
  );
}

export default App;
