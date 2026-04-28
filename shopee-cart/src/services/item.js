//casos  de uso dos itens

// criar item subtotal certo

async function create(name, price, quantity){
    return{
        name,
        price,
        quantity,
        subtotal: () - price * quantity,
    };
}
export default createItem;