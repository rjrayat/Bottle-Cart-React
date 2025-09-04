
const addToLs = id => {

    const cart = getStoredCart()
    cart.push(id)

    saveCartToLs(cart)

}

const saveCartToLs = cart => {

    const cartStringified = JSON.stringify(cart)
    localStorage.setItem('cart', cartStringified)

}

const getStoredCart = () => {

    const storedCartString = localStorage.getItem('cart')
    if (storedCartString) {
        return JSON.parse(storedCartString)
    } else {
        return []
    }
}


export {addToLs, getStoredCart}

