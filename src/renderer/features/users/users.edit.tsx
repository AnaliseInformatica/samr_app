import {
  Field,
  Input,
  Label,
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from "@headlessui/react";
import { Ring } from "ldrs/react";
import "ldrs/react/Ring.css";
import { useEffect, useState } from "react";
import { IMaskInput } from "react-imask";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useConfirmationModalContext } from "../../confirmation.modal";
import { parseRoleValue } from "../../enums/roles.enum";
import RolesService from "../../services/roles.service";
import UsersService from "../../services/users.service";
import RequestUserDTO from "../../types/users/request-user.dto";
import ResponseRoleDTO from "../../types/users/response-role.dto";

const EditUsers: React.FC = () => {
  const navigate = useNavigate();
  const handleConfirmation = useConfirmationModalContext();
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
    RolesService.getAllRoles()
      .then((response) => setRoles(response.data))
      .catch((error) =>
        handleConfirmation({
          title: "Erro",
          description: `${error.response?.data?.message ?? error}`,
          onClick: () => navigate("/users"),
          onClose: () => navigate("/users"),
        }),
      );
  }, []);

  const handleForm = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { id, value } = e.target;

    setUserForm({ ...userForm, [id]: value });
  };

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    setSaving(true);
    await UsersService.updateUser(state.id, userForm)
      .then(() => navigate("/users"))
      .catch((error) =>
        handleConfirmation({
          title: "Erro",
          description: `${error.response?.data?.message ?? error}`,
        }),
      )
      .finally(() => setSaving(false));
  };

  return (
    <div className="w-element w-content">
      <div className="w-element w-header cmd2wlk">
        <div className="w-element w-header-title">
          <Link className="w-element c8bwdz6 c1wslxy7" to="/users">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-element ccqbcuh c187tycp c1k0v7s lucide lucide-arrow-left-icon lucide-arrow-left"
            >
              <path d="m12 19-7-7 7-7" className="w-element"></path>
              <path d="M19 12H5" className="w-element"></path>
            </svg>
          </Link>
          <h1 className="w-element crhhkps">Editar Usuário</h1>
        </div>
      </div>
      <div className="w-element w-main cmd2wlk">
        <form onSubmit={handleSubmit} className="w-element w-form">
          <div className="w-element w-grid c10i8t9c c144wjom">
            <Field className="w-element w-field-input c101h2at c1sn57gi">
              <Label className="w-element w-label">* Usuário</Label>
              <Input
                id="displayName"
                type="text"
                maxLength={255}
                onChange={handleForm}
                value={userForm.displayName}
                className="w-element w-input"
              ></Input>
            </Field>
            <Field className="w-element w-field-input c101h2at c1sn57gi">
              <Label className="w-element w-label">* E-mail</Label>
              <Input
                id="email"
                type="text"
                maxLength={255}
                onChange={handleForm}
                value={userForm.email}
                className="w-element w-input"
              ></Input>
            </Field>
            <Field className="w-element w-field-input c1ri9088">
              <Label className="w-element w-label">Telefone</Label>
              <IMaskInput
                id="phoneNumber"
                mask={["(00) 0000-0000", "(00) 00000-0000"]}
                maxLength={15}
                unmask={true}
                onAccept={(value: string) =>
                  setUserForm({ ...userForm, phoneNumber: value })
                }
                value={userForm.phoneNumber}
                className="w-element w-input"
              ></IMaskInput>
            </Field>
            <Field className="w-element w-field-select">
              <Label className="w-element w-label">* Função</Label>
              <Listbox
                value={userForm.roleId}
                onChange={(value) =>
                  setUserForm({ ...userForm, roleId: value })
                }
              >
                <ListboxButton className="w-element w-select">
                  {parseRoleValue(userForm.roleId)}
                  <svg
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-element cx3fugq c1ek0g2j c1t4wgng c10v9x cjbuava c16qm41d lucide lucide-chevron-down-icon lucide-chevron-down"
                  >
                    <path d="m6 9 6 6 6-6" className="w-element"></path>
                  </svg>
                </ListboxButton>
                <ListboxOptions
                  anchor="bottom"
                  transition
                  className="w-element w-select"
                >
                  {roles.map((role) => (
                    <ListboxOption
                      key={role.role}
                      value={role.role}
                      className="w-option"
                    >
                      {parseRoleValue(role.role)}
                    </ListboxOption>
                  ))}
                </ListboxOptions>
              </Listbox>
            </Field>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="w-element w-submit"
          >
            {saving ? <Ring size={20} stroke={3} color="#ffffff" /> : "Salvar"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditUsers;
