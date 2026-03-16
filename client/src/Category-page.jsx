import Header from "./Header"
import { useState, useEffect } from "react"
import axios from "axios";
import Card from "./Card"
import { Link,  useNavigate, useParams} from "react-router-dom";
import "./Category-page.css"

function CategoryPage() {
    const { slug } = useParams();
    const [color, setColor] = useState("#bf5a07");
    const [name, setName] = useState();
    const [categories, setCategories] = useState([]);
    const [notes, setNotes] = useState([]);

    

      useEffect(()=>{
        if (!slug) return;

        axios.post("/data", {slug})
        .then((res)=>{
             setColor(res.data.results.color);
             setName(res.data.results.name);
              setNotes(Array.isArray(res.data.notes) ? res.data.notes : [])

        })
        .catch((err)=>{console.log(err)})
    }, [slug]);

      const btnColor = {
              backgroundColor: color,
              border: color
            };

    useEffect(()=>{
        axios.get("/categories")
        .then((res)=>{
             setCategories(res.data.categories);
             
        })
        .catch((err)=>{console.log(err)})
    }, []);
  return (
     <>
        <Header items={categories} title={name} color={color}/>
        <div className="page">
            <div className="notePage">
           { notes.map((note) => {
                
                return (<Card key={note.noteid} name={note.title} color={color} content={note.body} />)
            })}
            </div>
            
            <Link className="btn plius" style={btnColor} to={`/create/note`}>+</Link>
            
        </div>
        </>
  );

}

export default CategoryPage