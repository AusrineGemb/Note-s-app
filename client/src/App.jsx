import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainPage from "./MainPage"
import CreateCategory from "./Create-category";
import CreateNote from "./Create-note";
import CategoryPage from "./Category-page";


function App() {


  return (
  
      
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage/>}/>
        <Route path="/create/category" element={<CreateCategory/>}/>
        <Route path="/create/note" element={<CreateNote/>}/>
        <Route path="/category/:slug" element={<CategoryPage/>} />
      </Routes>
    </BrowserRouter>
      
  )
}

export default App
