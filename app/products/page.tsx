import ProductsList from "./products-list";



export default function ProductsPage() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Produtos</h1>
      <ProductsList />
    </div>
  );
}