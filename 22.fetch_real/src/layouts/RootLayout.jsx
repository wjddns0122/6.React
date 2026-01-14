import { NavLink, Outlet } from "react-router-dom";

const linkStyle = ({ isActive }) => ({
    textDecoration: "none",
    fontWeight: isActive ? 700 : 400,
});

export default function RootLayout() {
    return (
        <div style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
            <nav style={{ display: "flex", gap: 12, padding: 16 }}>
                <NavLink to="/" end style={linkStyle}>
                    Home
                </NavLink>
                <NavLink to="/users" style={linkStyle}>
                    Users
                </NavLink>
                <NavLink to="/posts" style={linkStyle}>
                    Posts
                </NavLink>
                <NavLink to="/about" style={linkStyle}>
                    About
                </NavLink>
            </nav>

            <hr />

            {/* 네브링크로 이동했을 때 여기 아래도 차일드(child)로 렌더링 */}
            <Outlet />
        </div>
    );
}
