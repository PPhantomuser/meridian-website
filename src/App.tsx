import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import { DocsLayout } from "./pages/DocsLayout";
import { DocViewer } from "./pages/DocViewer";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/docs" element={<DocsLayout />}>
          <Route path=":docId" element={<DocViewer />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
