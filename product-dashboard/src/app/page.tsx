import { products } from "@/data/products"

export default function Home() {
    const totalProducts = products.length
    const activeProducts = products.filter((p) => p.isActive).length
    const totalStock = products.reduce((sum, p) => sum + p.stock, 0)

    return (
        <>
            <h1>Product Inventory Dashboard</h1>
            <p>See and manage all your products in one place.</p>

            <div className="statRow">
                <div className="statBox">
                    <p>Total products</p>
                    <p className="statNumber">{totalProducts}</p>
                </div>
                <div className="statBox">
                    <p>Active products</p>
                    <p className="statNumber">{activeProducts}</p>
                </div>
                <div className="statBox">
                    <p>Total stock</p>
                    <p className="statNumber">{totalStock}</p>
                </div>
            </div>
        </>
    )
}
