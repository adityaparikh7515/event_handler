import { useState } from "react";

const Product = () => {
    const [product, setProduct] = useState([])
    const [name, setName] = useState("")
    const [image, setImage] = useState("")
    const [description, setDescription] = useState("")
    const [price, setPrice] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault();
        const newProduct = {
            id: Date.now(),
            name: name,
            description: description,
            price: price,
            image: image
        };
        setProduct([...product, newProduct]);
        setName("");
        setDescription("");
        setPrice("");
        setImage("");

    }
    return (
        <div>

            <h2>Product Form</h2>

            <form onSubmit={handleSubmit} >
                <input type="text" placeholder="Enter name." value={name} onChange={(e) => setName(e.target.value)} />
                <input type="text" placeholder="Enter description." value={description} onChange={(e) => setDescription(e.target.value)} />
                <input type="text" placeholder="Enter price." value={price} onChange={(e) => setPrice(e.target.value)} />
                <input type="text" placeholder="Enter image." value={image} onChange={(e) => setImage(e.target.value)} />
            </form>
            <button onClick={handleSubmit}>Add Product</button>

            <div className="product_container">
                {product.map((p) => (
                    <div className="card" key={p.id}>
                        <img src={p.image} alt="" />
                        <h3>{p.name}</h3>
                        <p>{p.description}</p>
                        <p>price:{p.price}</p>
                        <button>Shop now</button>
                    </div>
                ))}
            </div>
        </div>

    )
}

export default Product;