import SearchInput from "./search-input";
import UsersList from "./users-list";


export default function UsersPage({
  searchParams,
}: {
  searchParams: { search?: string };
}) {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Usuários</h1>
      <SearchInput />
      <UsersList search={searchParams.search || ""} />
    </div>
  );
}