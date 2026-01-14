import { Routes, Route } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import Home from "./pages/Home";
import Users from "./pages/Users";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

function App() {
    return (
        <Routes>
            {/* 상단의 navBar */}
            <Route path="/" element={<RootLayout />}>
                {/* 물리적 페이지 */}
                <Route index element={<Home />} />

                {/* 정적 페이지 */}
                <Route path="users" element={<Users />} />
                <Route path="about" element={<About />} />

                {/* 404 페이지 디자인 */}
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    );
}

export default App;
