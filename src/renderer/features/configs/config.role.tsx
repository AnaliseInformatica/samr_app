import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import { Ring } from "ldrs/react";
import "ldrs/react/Ring.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Rotate from "../../../assets/rotate.svg";
import Save from "../../../assets/save.svg";
import ShieldCheck from "../../../assets/shield-check.svg";
import TableCheckbox from "../../components/table-checkbox.input";
import { useConfirmationModalContext } from "../../confirmation.modal";
import { parsePermissionValue } from "../../enums/permissions.enum";
import { parseRoleValue } from "../../enums/roles.enum";
import PermissionService from "../../services/permissions.service";
import RolesService from "../../services/roles.service";
import RequestRoleDTO from "../../types/users/request-role.dto";

const PERMISSION_ACTIONS = ["WRITE", "UPDATE", "DELETE"];

const ConfigRole: React.FC = () => {
  const navigate = useNavigate();
  const handleConfirmation = useConfirmationModalContext();
  const [saving, setSaving] = useState<boolean>(false);
  const [reset, setReset] = useState<boolean>(false);
  const [permissions, setPermission] = useState<string[]>([]);
  const [roleForm, setRoleForm] = useState<RequestRoleDTO[]>([]);

  useEffect(() => {
    RolesService.getAllRoles()
      .then((response) =>
        setRoleForm(
          response.data.map((roleResponse) => ({
            role: roleResponse.role,
            permissionIds: roleResponse.permissions ?? [],
          })),
        ),
      )
      .catch((error) =>
        handleConfirmation({
          title: "ERRO",
          description: `${error.response?.data?.message ?? error}`,
          onClick: () => navigate(0),
          onClose: () => navigate(0),
        }),
      );

    PermissionService.getAllPermissions()
      .then((response) => setPermission(response.data))
      .catch((error) =>
        handleConfirmation({
          title: "ERRO",
          description: `${error.response?.data?.message ?? error}`,
          onClick: () => navigate(0),
          onClose: () => navigate(0),
        }),
      );
  }, [reset]);

  const handleForm = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, name, value, checked } = e.target;

    type ArrayKeys = {
      [K in keyof RequestRoleDTO]: RequestRoleDTO[K] extends string[]
        ? K
        : never;
    }[keyof RequestRoleDTO];

    const key = e.target.name as ArrayKeys;

    setRoleForm([
      ...roleForm.map((form) =>
        form.role === id
          ? {
              ...form,
              [name]: checked
                ? [...new Set([...form[key], value])]
                : form.permissionIds.filter((id) => id !== value),
            }
          : form,
      ),
    ]);
  };

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    setSaving(true);
    await RolesService.updateRole(roleForm)
      .then(() => navigate(0))
      .catch((error) =>
        handleConfirmation({
          title: "ERRO",
          description: `${error.response?.data?.message ?? error}`,
        }),
      )
      .finally(() => setSaving(false));
  };

  return (
    <section className="flex flex-col grow shrink-0 rounded-2xl border border-border bg-card shadow-card">
      <div className="flex flex-wrap items-start justify-between p-4 border-b border-border">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <ShieldCheck className="h-5 w-5 text-primary" />
          Permissões por função
        </h2>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col grow shrink-0">
        <TabGroup className="flex flex-col grow shrink-0">
          <TabList className="flex flex-wrap items-center gap-4 border-b border-border p-5">
            {roleForm.map((role) => (
              <Tab
                id={parseRoleValue(role.role)}
                className="inline-flex items-center gap-2 rounded-lg px-5 py-2 data-selected:bg-primary data-selected:text-primary-foreground font-medium bg-muted text-muted-foreground data-hover:bg-sidebar-accent data-hover:text-sidebar-accent-foreground"
              >
                <span>{parseRoleValue(role.role)}</span>
              </Tab>
            ))}
          </TabList>
          <TabPanels className="flex flex-col grow shrink-0">
            {roleForm.map((role) => (
              <TabPanel className="flex grow shrink-0 w-px h-px min-w-full max-h-full overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-card">
                    <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
                      <th className="px-5 py-3 font-medium">Função</th>
                      <th className="w-24 px-5 py-3 font-medium text-center">
                        Criar
                      </th>
                      <th className="w-24 px-5 py-3 font-medium text-center">
                        Editar
                      </th>
                      <th className="w-24 px-5 py-3 font-medium text-center">
                        Excluir
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {Array.from(
                      Map.groupBy(
                        permissions,
                        (permission) => permission.split("_")[1],
                      ),
                      ([id, actions]) => ({
                        id,
                        actions: [
                          ...new Set(
                            actions.map((action) => action.split("_")[0]),
                          ),
                        ],
                      }),
                    ).map((module) => (
                      <tr
                        id={module.id}
                        className="h-px border-t border-border transition-colors hover:bg-accent/40"
                      >
                        <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 font-medium">
                          {parsePermissionValue(module.id)}
                        </td>
                        {PERMISSION_ACTIONS.map((action) =>
                          module.actions.includes(action) ? (
                            <TableCheckbox
                              id={role.role}
                              name="permissionIds"
                              value={action + "_" + module.id}
                              checked={role.permissionIds.includes(
                                action + "_" + module.id,
                              )}
                              onChange={handleForm}
                            />
                          ) : (
                            <td className="px-5 py-3.5 text-muted-foreground h-[inherit] max-w-2xs min-w-min text-center">
                              <span className="text-muted-foreground">—</span>
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                    <tr></tr>
                  </tbody>
                </table>
              </TabPanel>
            ))}
          </TabPanels>
        </TabGroup>
        <div className="flex items-center justify-between border-t border-border p-4">
          <button
            type="button"
            disabled={saving}
            onClick={() => setReset(!reset)}
            className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2 text-sm font-medium text-foreground hover:bg-background"
          >
            <Rotate className="h-4 w-4" />
            Descartar
          </button>
          <button
            id="submit"
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            {saving ? (
              <Ring size={20} stroke={3} color="#ffffff" />
            ) : (
              <>
                <Save className="h-4 w-4" />
                Salvar permissões
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
};

export default ConfigRole;
