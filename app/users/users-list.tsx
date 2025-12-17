import { Card, CardContent } from "@/components/ui/card";
import { getUsers } from "./users.service";



export default async function UsersList({ search }: { search: string }) {
  const users = await getUsers(search);

  if (!users.length) {
    return <p className="text-muted-foreground">Nenhum usuário encontrado</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {users.map(user => (
        <Card key={user.id}>
          <CardContent className="p-4">
            <p className="font-medium">{user.name}</p>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}