import Header from "./Header"
import { useState, useEffect } from "react"
import axios from "axios";
import Card from "./Card"
import { Link,  useNavigate} from "react-router-dom";
import "./CreateNote.css"

function CreateNote() {

    const [title, setTitle] = useState();
    const [content, setContent] = useState();
    const [color, setColor] = useState("#bf5a07");
    const [idCategory, setIdCategory] = useState();
    const [categoryName, setCategoryName] = useState();
    const [categories, setCategories] = useState([]);
    const [deleted, setDeleted] = useState(true);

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

      useEffect(()=>{
        if (!idCategory) return;

        axios.post("/data", {idCategory})
        .then((res)=>{
             setColor(res.data.results.color);
             setCategoryName(res.data.results.name);
             

             
        })
        .catch((err)=>{console.log(err)})
    }, [idCategory]);

    const navigate = useNavigate();

    function handleSubmit(e) {
        e.preventDefault()

        axios.post("/api/create/note", {title, content, idCategory})
        .then((res) => {
            
            navigate("/");
            console.log(res);            
        })
        .catch((err) => {console.log(err);
        })
    }

   return(<>
    <Header items={categories} color={color}  title={categoryName}/>
    
    <div className="color-picker-container">
                <h1>Create a note</h1>
                <Card name={title} color={color} content={content}/>
                <form onSubmit={handleSubmit}>
                    
                    <select className="form-select my-3 form-group" aria-label="Default select example" value={idCategory || ""} required onChange={(e) => setIdCategory(e.target.value)}>
                        <option value="" disabled>Select note's category</option>
                        {categories.map((category) => (
                            <option key={category.id} value={category.id} >
                                {category.name}
                            </option>
                        ))};
                    </select>
                    
                    <div className="form-group my-3">
                        <label htmlFor="name" className="title">Note's name</label>
                        <input type="text" name="name" id="name" required onChange={(e) => setTitle(e.target.value)}/>
                    </div>
                    <div className="form-group my-3">
                        <label htmlFor="exampleFormControlTextarea1" className="form-label">Example textarea</label>
                        <textarea className="form-control" id="exampleFormControlTextarea1" rows="3" required onChange={(e) => setContent(e.target.value)}></textarea>
                    </div>
                    <div className="form-group center">
                        <button type="submit" className="but btn btn-primary" style={btnColor}>Save</button>
                    </div>
                </form>
               
            </div>
    
   </>)


}

export default CreateNote;