import Test from "./components/Test";
import resp from "./books";
import LibraryCard from "./components/LibraryCard";

const App = () => {
    return (
        <>
         <div className = "container">
            <h1>Hello World</h1>
            <Test name = "Shane"/>
            <Test name = "Ash"/>
            <Test name = "Michael"/>
            <Test name = "Gabe"/>
            <Test name = "Garza"/>
            <Test name = "Yese"/>
            <Test name = "Ryan"/>
            <Test />
            <hr />
            <h1>Books:</h1>
            {resp.books.map((book) => (
                <LibraryCard book ={book} key={book.id} />
            ))}
            </div>
        </>
    );
};

export default App; //make sure you export 