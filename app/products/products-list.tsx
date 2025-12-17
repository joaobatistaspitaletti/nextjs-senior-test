import { getProducts } from "./products.service";

export default async function ProductsList() {
  const products = await getProducts();


  return (
    <ul className="space-y-2">
      {products.map((product: any) => (
        <li key={product.id} className="border p-2 rounded">
          <p className="font-medium">{product.title}</p>
          <p className="text-sm text-muted-foreground">{product.category}</p>
        </li>
      ))}
    </ul>
  );
}