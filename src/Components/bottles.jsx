import { useEffect, useState } from "react"
import Bottle from "./bottle"
import './bottle.css'
import { addToLs, getStoredCart } from "../utilities/localStorage"

function Bottles () {

    const  [bottles, setBottles] = useState([])
    const [cart, SetCart] = useState([])

    useEffect(() =>{
        fetch('bottles.json')
        .then(res => res.json())
        .then(data => setBottles(data))

    } , [])

    useEffect(()=> {
        if(bottles.length > 0) {
            const storedCart = getStoredCart()
            const savedCart = [];
            for (const id of storedCart ){
                console.log(id)

                const bottle = bottles.find(bottles => bottles.id === id );
                if(bottle){
                    savedCart.push(bottle)
                }
            }

            SetCart(savedCart)
            
        }
    },[bottles])

    const cartHandler = product =>{
        console.log(product.name)
        const newCart = [...cart, product]
        SetCart(newCart)
        addToLs(product.id)
    }

    return (
        <>
        
            <h3> Available Product : {bottles.length} </h3>

            <h4>Cart : {cart.length}</h4>
            
            {
                cart.map(names => <li> : {names.name} Added to cart </li>)
            }
            
            <div className="bottle-container">
                {
                    bottles.map(bottle => 
                        <Bottle key={bottle.id} cartHandler={cartHandler} bottle={bottle} >
                        
                        </Bottle>)
                }
            </div>
        
        </>
        
    )
}

export default Bottles
