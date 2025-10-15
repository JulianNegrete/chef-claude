export default function MainContent() {
    return (
        <main className="MainContent">
            <form className="MainContent--form">
                <input
                    type="text"
                    aria-label="Add Ingredient"
                    className="MainContent--input"
                    placeholder="e.g oregano"/>
                <button className="MainContent--button">
                    + Add Ingredient
                </button>
            </form>
        </main>
    )
}