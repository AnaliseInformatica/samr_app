import { Ring } from "ldrs/react";
import "ldrs/react/Ring.css";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import FieldInput from "../../components/field.input";
import FieldSelect from "../../components/field.select";
import { useConfirmationModalContext } from "../../confirmation.modal";
import { parseRoleValue } from "../../enums/roles.enum";
import { useNavbarContext } from "../../navbar";
import RolesService from "../../services/roles.service";
import UsersService from "../../services/users.service";
import RequestUserDTO from "../../types/users/request-user.dto";
import ResponseRoleDTO from "../../types/users/response-role.dto";

const EditUsers: React.FC = () => {
  const navigate = useNavigate();
  const handleConfirmation = useConfirmationModalContext();
  const { setProps } = useNavbarContext();
  const { state } = useLocation();
  const [saving, setSaving] = useState<boolean>(false);
  const [roles, setRoles] = useState<ResponseRoleDTO[]>([]);
  const [userForm, setUserForm] = useState<RequestUserDTO>({
    displayName: state.displayName,
    email: state.email,
    phoneNumber: state.phoneNumber,
    roleId: state.role.role,
  });

  useEffect(() => {
    setProps(() => ({
      title: "Editar Usuário",
    }));
  }, [setProps]);

  useEffect(() => {
    RolesService.getAllRoles()
      .then((response) => setRoles(response.data))
      .catch((error) =>
        handleConfirmation({
          title: "ERRO",
          description: `${error.response?.data?.message ?? error}`,
          onClick: () => navigate("/users/list"),
          onClose: () => navigate("/users/list"),
        }),
      );
  }, []);

  const handleForm = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { id, value } = e.target;

    console.log(userForm.phoneNumber)

    setUserForm({ ...userForm, [id]: value });
  };

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    setSaving(true);
    await UsersService.updateUser(state.id, userForm)
      .then(() => navigate("/users/list"))
      .catch((error) =>
        handleConfirmation({
          title: "ERRO",
          description: `${error.response?.data?.message ?? error}`,
        }),
      )
      .finally(() => setSaving(false));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col grow shrink-0 rounded-2xl border border-border bg-card shadow-card"
    >
      <div className="grid grow gap-5 p-6 auto-rows-max grid-cols-1 lg:grid-cols-2">
        <FieldInput
          id="displayName"
          type="text"
          label="* Usuário"
          maxLength={255}
          onChange={handleForm}
          value={userForm.displayName}
        />
        <FieldInput
          id="email"
          type="text"
          label="* E-mail"
          maxLength={255}
          onChange={handleForm}
          value={userForm.email}
        />
        <FieldInput
          id="phoneNumber"
          type="text"
          label="Telefone"
          colSpan={1}
          maxLength={16}
          onChange={handleForm}
          value={userForm.phoneNumber}
          mask={["(00) 0000-0000", "(00) 00000-0000"]}
        />
        <FieldSelect
          id="roleId"
          label="* Função"
          options={roles}
          colSpan={1}
          value={userForm.roleId}
          getOptionKey={(option) => option.role}
          getOptionLabel={(option) => parseRoleValue(option.role)}
          onChange={(value) =>
            setUserForm({ ...userForm, roleId: String(value) })
          }
        />
      </div>
      <div className="flex items-center justify-between border-t border-border p-4">
        <Link
          to="/users/list"
          className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2 text-sm font-medium text-foreground hover:bg-background"
        >
          Cancelar
        </Link>
        <button
          id="submit"
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          {saving ? <Ring size={20} stroke={3} color="#ffffff" /> : "Salvar"}
        </button>
      </div>
    </form>
  );
};

export default EditUsers;
