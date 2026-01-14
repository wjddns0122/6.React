import Footer from "./Footer";
import Header from "./Header";

function App() {
    const pageTitle = "Welcome to My Website";
    const copyrightYear = 2026;

    return (
        <div>
            <Header title={pageTitle} />
            <main>
                <p>Hello, React</p>
            </main>
            <Footer year={copyrightYear} />
        </div>
    );
}

export default App;
