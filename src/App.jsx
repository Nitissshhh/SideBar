import SidebarLayout from "./components/SidebarLayout";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <div className="flex">
         <SidebarLayout/>    

        {/* Main content area */}
        <main className="flex-1 p-4">
          <Routes>
            <Route path="/" element={<h1>Home Page</h1>} />
            <Route path="/dashboard" element={<h1>Dashboard Page</h1>} />
            <Route path="/projects" element={<h1>Projects Page</h1>} />
            <Route path="/calendar" element={<h1>Calendar Page</h1>} />
            <Route path="/tasks" element={<h1>Tasks Page</h1>} />
            <Route path="/reporting" element={<h1>Reporting Page</h1>} />
            <Route path="/settings" element={<h1>Settings Page</h1>} />
            <Route path="/help" element={<h1>Help Page</h1>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
