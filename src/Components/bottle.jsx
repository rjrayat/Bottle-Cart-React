import './bottle.css';

export default function Bottle ({bottle, cartHandler}) {
    const {id, img, name, price} = bottle



    return (
        <>

        <div className='bottle-box'> 
            
            <img className="bottle-box-img" src={img} alt="" />
            
            <h3>Name :{name}</h3>
            <h4>Price : {price}</h4>
            <h5>Id: {id} </h5>
            <button onClick={()=>cartHandler(bottle)}>Add To Cart</button>
        </div>
        </>
    )
}