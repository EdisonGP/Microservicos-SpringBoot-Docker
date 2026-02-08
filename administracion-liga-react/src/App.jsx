import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import TeamsPage from "./pages/TeamsPage";
import PlayersPage from "./pages/PlayersPage";
import FixturesPage from "./pages/FixturesPage";
import MatchReportPage from "./pages/MatchReportPage";
import FinancePage from "./pages/FinancePage";
import RefereesPage from "./pages/RefereesPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="teams" element={<TeamsPage />} />
          <Route path="teams/:teamId/players" element={<PlayersPage />} />
          <Route path="fixtures" element={<FixturesPage />} />
          <Route path="matches/:matchId" element={<MatchReportPage />} />
          <Route path="finances" element={<FinancePage />} />
          <Route path="referees" element={<RefereesPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
