// Example Component: menggunakan API client

import { useEffect } from "react"
import { useProducts, useCategories } from "@/lib/hooks/useApi"

export function ProductsExample() {
  const { products, loading, error, fetchProducts } = useProducts()
  const { categories, fetchCategories } = useCategories()

  useEffect(() => {
    // Fetch categories
    fetchCategories()
    // Fetch all products
    fetchProducts()
  }, [fetchProducts, fetchCategories])

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>

  return (
    <div>
      <h1>Products</h1>
      <p>Total Products: {products.length}</p>

      <ul>
        {products.map((product: any) => (
          <li key={product.id}>
            <h3>{product.name}</h3>
            <p>Price: Rp {product.price.toLocaleString("id-ID")}</p>
            <p>Rating: {product.rating} / 5</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

// Example: Filter products by category
export function FilteredProductsExample() {
  const { products, loading, fetchProducts } = useProducts()

  const handleFilterByCategory = async (category: string) => {
    await fetchProducts({ category })
  }

  return (
    <div>
      <button onClick={() => handleFilterByCategory("romantis")}>
        Romantic
      </button>
      <button onClick={() => handleFilterByCategory("pernikahan")}>
        Wedding
      </button>
      <button onClick={() => handleFilterByCategory("ulang-tahun")}>
        Birthday
      </button>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {products.map((product: any) => (
            <li key={product.id}>{product.name}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

// Example: Search products
export function SearchExample() {
  const { products, fetchProducts } = useProducts()

  const handleSearch = async (query: string) => {
    await fetchProducts({ search: query })
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Search products..."
        onChange={(e) => handleSearch(e.target.value)}
      />

      <ul>
        {products.map((product: any) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </div>
  )
}
