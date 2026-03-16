import { Link } from "react-router-dom";//Navigate, useNavigate
import Header from "./Header"
import Card from "./Card"
import { useState, useEffect } from "react"
import axios from "axios";
import "./MainPage.css"

function MainPage() {
    const [categories, setCategories] = useState([]);
    const [notes, setNotes] = useState([]);
    const [deleted, setDeleted] = useState(true);

    useEffect(()=>{
        axios.get("/categories")
        .then((res)=>{
             setCategories(res.data.categories);
             setNotes(res.data.notes);
        })
        .catch((err)=>{console.log(err)})
    }, []);


/*return items.map((category) => (
    <li key={category.id}>
      <a className="dropdown-item" href="#">{category.name}</a>
    </li> 
  ));*/


    return(
        <>
        <Header items={categories}/>
        <div className="page">
            <div className="notePage">
           { notes.map((note) => {
                const category = categories.find(
                    (item) => item.id === note.categoryid
                );
                return (<Card key={note.noteid} name={note.title} color={category.color} content={note.body} />)
            })}
            
            </div>
            
            <Link className="btn plius" to={`/create/note`}>+</Link>
            
        </div>
        </>
        
    )
    
}

export default MainPage