
import proptypes from 'prop-types'
function Student(props){
    return(
        <div>
            <p>Name:{props.name} </p>
            <p>Age: {props.name}</p>
            <p>Student:{props.isStudent} ? "Yes" : "No"</p>
        </div>

    );
}
// ther ways of using props
Student.proptypes={
    name:proptypes.string,
    age:proptypes.number,
    isStudent:proptypes.bool,
}
Student.defaultProps={
    name:"Guest",
    age:2,
    isStudent:false
}
export default Student