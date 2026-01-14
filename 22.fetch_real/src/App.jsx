import { Routes, Route } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import Home from "./pages/Home";
import Users from "./pages/Users";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import UserDetail from "./pages/UserDetail";
import Posts from "./pages/Posts";

function App() {
    return (
        <Routes>
            {/* 상단의 navBar */}
            <Route path="/" element={<RootLayout />}>
                {/* 물리적 페이지 */}
                <Route index element={<Home />} />

                {/* 정적 페이지들 (/users, /about) */}

                {/* 사용자들 (/users, /users/:userId) 을 동일 계층으로 봐서 silbings */}
                <Route path="users" element={<Users />} />
                <Route path="users/:userId" element={<UserDetail />} />

                {/* 사용자들 (/users, /:userId)를 계층 구조로 봐서 parent/child 관계 */}
                {/* <Route path="users">
                    <Route index element={<Users />} />
                    <Route path=":userId" element={<UserDetail />} />
                </Route> */}

                <Route path="posts" element={<Posts />} />

                <Route path="about" element={<About />} />

                {/* 404 페이지 디자인 */}
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    );
}

export default App;
