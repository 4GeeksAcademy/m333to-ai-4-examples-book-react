const Test = ({name =  "arbitrary person" }) => {
    return (
        <h2>
        
           {/* Hello <code>&#91; {name} &#93;</code>  */}
           Hello <code> [ {name} ]</code> 
        </h2>
    );
   };

   export default Test;