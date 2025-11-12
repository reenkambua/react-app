
import Header from "./header.jsx"
import Footer from "./header.jsx"
import Food from "./food.jsx"
import Card from "./card.jsx"
import Button from "./button.jsx"
import Student from "./student props.jsx"
import UserGreeting from "./userGreeting.jsx"


function App() {
  return(

    <>
    <Header/>
    <Card/>
    <Button/>
    <Footer/>
    <Student name="reen" age={23} isStudent={true}></Student>
    
    {/* for default props */}
    <Student/>
    <UserGreeting isLoggedIn={true} username="reen"/>

     

    </>

  );
  
}

export default App
