import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import TableGeneratorPage from './components/table-generator/TableGeneratorPage';
import DiagramBuilderPage from './components/diagram-builder/DiagramBuilderPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/tables" replace />} />
        <Route path="tables" element={<TableGeneratorPage />} />
        <Route path="charts" element={<DiagramBuilderPage />} />
      </Route>
    </Routes>
  );
}

export default App;

