import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SearchForm from './Components/Searchform.jsx'  

function App() {
  const [count, setCount] = useState(0)
    const [recipelist, setrecipelist] = useState([]); //MEAL LIST?
    const [hasrunonce, sethasrunonce] = useState(true);
    //Can only search through the a section of their database since it was free.
    let  hasnotrunonce = true;
    const responsecheck = async () => {
        const response = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?f=a");
        const data = await response.json();
        setrecipelist(data.meals);
    };
    //20 things in each ingredient section
    let listoutput = [];
    class recipe 
    {
        constructor(name, image, description, ingredients,category) //themealdb does not have cooking time or description so we will put the two tegether via instructions
        {
            this.name = name;
            this.image = image;
            this.instructions = description; //It's Just a string of instructions, api does not have any description objects
            this.ingredients = ingredients;//list of objects with ingredient and measure
            this.category=category
        }
    }
    let recipeoutput = [];
    for(let i = 0; i < recipelist.length; i++)
    {
        for(let j = 1; j < 21; j++ )
        {
            const ingredient = recipelist[i][`strIngredient${j}`]; 
            const measure = recipelist[i][`strMeasure${j}`];
            if(ingredient !== null && ingredient !== "")
            {
                listoutput.push({ingredient, measure});
            }
        }
        recipeoutput.push(new recipe (recipelist[i].strMeal, recipelist[i].strMealThumb, recipelist[i].strInstructions, listoutput, recipelist[i].strCategory));
        listoutput = [];
    }

    if(hasrunonce) //MAKE SURE IT RUNS ONCE SO MEAL LIST IS POPULATED BEFORE IT TRIES TO CREATE RECIPE OBJECTS
    {
        responsecheck();
        sethasrunonce(false);
    }

    console.log(recipeoutput);

  return (
    <>
      <SearchForm DALIST={recipeoutput} />
    </>
  )
}

export default App
