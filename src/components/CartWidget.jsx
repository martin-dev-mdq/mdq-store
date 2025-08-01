import { AiOutlineShoppingCart } from "react-icons/ai";

function CartWidget() {
    return (
        <button className="btn btn-outline-light">
            <AiOutlineShoppingCart size={24} />
            <span className="badge bg-danger ms-2">0</span> {/* Número de productos, por ejemplo */}
    
        </button>
    )
}

export default CartWidget;
