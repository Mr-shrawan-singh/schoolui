import { useEffect, useState } from "react";
import DataTable from "../../components/Table";
import Drawer from "../../components/Drawer";
import Button from "../../components/Button";
import UserForm from "./UserForm";
import { getUsers, getUserById, deleteUser } from "../../api/userApi";
import toast from "react-hot-toast";

type User = {
  id: number;
  name: string;
  email: string;
};

type Mode = "create" | "edit" | "view";

const UserList = () => {
  const [data, setData] = useState<User[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);


  const [formInfo, setFormInfo] = useState<any>({data: null, mode: "create" as Mode});


  // fetch list
  const fetchUsers = async () => {
    const res = await getUsers(page);
    setData(res.data.data);
    console.log("API Response:", res.data); // Debug log
    setTotalPages(res.data.totalPages);
  };

  useEffect(() => {
    fetchUsers();
  }, [page]);

  // NEW
  const handleNew = () => {
   setFormInfo({data: null, mode: "create" ,open: true});
  };
  

  // EDIT
  const handleEdit = async (row: User) => {
    const res = await getUserById(row.id);
    setFormInfo({data: res.data.data, mode: "edit" ,open: true});

  };

  // VIEW
  const handleView = async (row: User) => {
    const res = await getUserById(row.id);
   setFormInfo({data: res.data.data, mode: "view" ,open: true});
  };

  // DELETE
  const handleDelete = async (row: User) => {
    await deleteUser(row.id);
    toast.success("User deleted");
    fetchUsers();
  };

  const columns = [
    { header: "ID", accessor: "id" },
    { header: "Name", accessor: "name" },
    { header: "Email", accessor: "email" },
  ] as any;

  return (
    <div>
      {/* Top bar */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Users</h2>
        <Button label="New" onClick={handleNew} />
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={data}
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
        showActions
        onEdit={handleEdit}
        onView={handleView}
        onDelete={handleDelete}
      />

      {/* Drawer */}
     {formInfo.open&& <Drawer open={formInfo.open} onClose={() => setFormInfo({...formInfo, open: false})}>
        <UserForm
          mode={formInfo.mode}
          userData={formInfo.data}
          onSuccess={() => {
            setFormInfo({...formInfo, open: false});
            fetchUsers();
            toast.success(
              formInfo.mode === "edit"
                ? "User updated"
                : "User created"
            );
          }}
        />
      </Drawer>}
    </div>
  );
};

export default UserList;