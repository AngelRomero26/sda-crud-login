// import { con } from "@/libs/mysql"
import axios from 'axios'
import ProductCard from './components/ProductCard';

async function loadProducts(){
  const {data} = await axios.get("http://localhost:3000/api/products")
  return data;
}
export default async function Home() {

  const products = await loadProducts()
  console.log(products)
  return (
    // <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
    <main>
      <div className='grid gap-4 grid-cols-4'>
        {products.map(product =>(
          <ProductCard product ={product} key={product.id} />
        ))}
      </div>
    </main>
    // </div>
  );
}
