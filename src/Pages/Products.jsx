import { Link, Outlet } from "react-router-dom"

const Products = () => {
  return (
    <div>
      <h1>Products</h1>

      <nav>
        <Link to="/male">Male</Link>
        <br />
        <Link to="/female">Female</Link>
      </nav>

      <Outlet />
    </div>
  )
}

export default Products