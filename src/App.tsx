
import Alert from "./components/Alert/Alert";

const App = () => {
    return (
        <>
         <div className = "container">

        <Alert 
            title ="Warning!"  
            body = "All your base belong to us!"
            severity = "success"
            />

        <Alert 
            title ="Warning!"  
            body = "All your base belong to us!"
            severity = "info"
            />

        <Alert 
            title ="Warning!"  
            body = "All your base belong to us!"
            severity = "warning"
            />

        <Alert 
            title ="Warning!"  
            body = "All your base belong to us!"
            severity = "danger"
            />

            </div>
        </>               
    );
};

export default App; //make sure you export 












            // <h1>Hello World</h1>
            // <Test name = "Shane"/>
            // <Test name = "Ash"/>
            // <Test name = "Michael"/>
            // <Test name = "Gabe"/>
            // <Test name = "Garza"/>
            // <Test name = "Yese"/>
            // <Test name = "Ryan"/>
            // <Test />
            // <hr />
            // <h1>Books:</h1>
            // {resp.books.map((book) => (
            //     <LibraryCard book ={book} key={book.id} />
            // ))}
            // import resp from "./books";
            // import LibraryCard from "./components/LibraryCard";
// import Test from "./components/Test";