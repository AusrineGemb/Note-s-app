import { useState, useEffect } from "react"
import axios from "axios";
import { Link,  useNavigate} from "react-router-dom";

import "./Create-category.css"
import Header from "./Header"
import Card from "./Card"



function CreateCategory() {
     
    const [color, setColor] = useState("#bf5a07");
    const btnColor = {
       backgroundColor: color,
       border: color
    };
 
    const [name, setName] = useState("Example")
    const [categories, setCategories] = useState([]);
    

    useEffect(()=>{
        axios.get("/categories")
        .then((res)=>{
             setCategories(res.data.categories);
             
        })
        .catch((err)=>{console.log(err)})
    }, []);

    

    const navigate = useNavigate();
    
    function handleSubmit(e) {
        e.preventDefault()

        axios.post("/api/create/category", {color, name})
        .then((res) => {
            
            navigate("/");
            console.log(res);            
        })
        .catch((err) => {console.log(err);
        })
    }
    return(<>
            <Header title={name} color={color} items={categories}/>
            <div className="color-picker-container">
                <h1>Create a category</h1>
                <Card name="testing" color={color}/>
                <form onSubmit={handleSubmit}>
                    <div className="form-group my-3">
                        <label htmlFor="name" className="title">Category's name</label>
                        <input type="text" name="name" id="name" required onChange={(e) => setName(e.target.value)}/>
                    </div>
                    <div className="form-group center">
                        <label>Select a Color</label>    
                    </div>
                    
                    <div className="form-group center">
                        <input type="color" value={color} onChange={(e) => setColor(e.target.value)}/>
                    </div>
                    <div className="form-group center">
                        <button type="submit" className="but btn btn-primary" style={btnColor}>Save</button>
                    </div>
                </form>
               
            </div></>)
}
export default CreateCategory
