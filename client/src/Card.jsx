
function Card(props) {

  const bColor = {
    backgroundColor: !props.color ? "#bf5a07ff" : props.color
  };

    return (
   
   <div className="card" >
  
  <div className="card-body">
    <div style={bColor} className="card-title container">
        <h5>{!props.name ? "Title" : props.name}</h5>
    </div>
    
    
    <p className="card-text">{!props.content ? "Some quick example text to build on the card title and make up the bulk of the card's content." : props.content}</p>
    
  </div>
</div>
        
    )
   
}

export default Card