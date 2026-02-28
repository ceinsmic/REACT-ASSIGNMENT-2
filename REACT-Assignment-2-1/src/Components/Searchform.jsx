import { useState } from "react";
function Searchform(props)
{
    const [indexresult, setindexresult] = useState(0);
    //console.log(props.DALIST[0]);
    // if(props.DALIST[0] !== null && props.DALIST[0] !== undefined)
    // {
    //     console.log(props.DALIST[0][`ingredients`][0]);
    // }x

    function handleSubmit(event)
    {
        event.preventDefault();
        const searchbyname = event.target.elements.search.value.toLowerCase();
        const dietaryfilter = event.target.elements.dietary.value.toLowerCase();
        const ingredientsearch = event.target.elements.ingredients.value.toLowerCase();
        let searchingredients = ingredientsearch.split(",").map(ingredient => ingredient.trim());
        for (let i = 0; i < props.DALIST.length; i++)
        {
            if(props.DALIST[i].name.toLowerCase().includes(searchbyname) && props.DALIST[i].category.toLowerCase().includes(dietaryfilter))
            {
                let ingredientthere = true;
                for (let j = 0; j < searchingredients.length; j++)
                {
                    if (!props.DALIST[i].ingredients.some(ingredient => ingredient.ingredient.toLowerCase().includes(searchingredients[j])))
                    {
                        ingredientthere = false;
                        break;
                    }
                }
                if (ingredientthere)
                {
                    setindexresult(i);
                    console.log(props.DALIST[i]);
                    return;
                }
            }   
        }
    }

    return(
    <div>
        <form onSubmit={handleSubmit}>
                <label htmlFor="search">Search by name</label>
                <input id="search" type="text" placeholder="Search..." />
                <label htmlFor="dietary">Filter by Dietary Restrictions </label>
                <input id="dietary" type="text" placeholder="Filter by dietary restrictions..." />
                <label htmlFor="ingredients">search by ingredients, please split multiple ingredients with ','</label>
                <input id="ingredients" type="text" placeholder="Search by ingredients..." />
                <button type="submit">Search</button>
        </form>
        <DALISTSHOWCASE listinput={props.DALIST[indexresult]} /> 
    </div>
    );//will always search index 0 as a start
}
function DALISTSHOWCASE(props)
{
    const [showdetails, setshowdetails] = useState(false); //YOU CAN USE THIS IN CHILD COMPONENT
    if(props.listinput == null || props.listinput.length == 0)
    {
        console.log(props.listinput);
        return (<div>placeholder</div>)
        //incase null at the start
    
    }
    return(
        <div>
            <h1>{props.listinput.name}</h1>
            <div>Click on the image for more details</div>
            <img src={props.listinput.image} alt={props.listinput.name} onClick={() => setshowdetails(true)} />
            {/* <button onClick={() => setshowdetails(true)}>View Details</button> */}
            {showdetails && (
                <div id="detailsDiv">
                    <p>{props.listinput.instructions}</p>
                    <h2>Ingredients:</h2>
                    <ul>
                        {props.listinput.ingredients.map((item, index) => (
                            <li key={index}>{item.ingredient}: {item.measure}</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    )

}
export default Searchform;
// The ability for users to enter multiple ingredients at once, separated by commas
// The application should display a list of recipes with accompanying images, along with the name of the recipe, cooking time, and a brief description
// Users should be able to filter recipes by dietary restrictions (e.g. vegan, gluten-free, etc.)
// Clicking on a recipe should display a more detailed view with ingredients and instructions