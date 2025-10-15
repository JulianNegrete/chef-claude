import Header from "./Components/Header.jsx"
import IngredientInput from "./Components/MainContent.jsx";
import MainContent from "./Components/MainContent.jsx";
/**
 * Challenge: Build the Header component in a separate file
 * and render it here in the App component
 */

export default function App() {
    return (
        <>
            <Header className="claude-png"></Header>
            <MainContent></MainContent>
        </>
    )
}
