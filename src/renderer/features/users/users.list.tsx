import { Ring } from "ldrs/react";
import "ldrs/react/Ring.css";
import {
  ChangeEvent,
  MouseEvent,
  useCallback,
  useEffect,
  useState,
} from "react";
import { Link, useNavigate } from "react-router-dom";
import { UUIDTypes } from "uuid";
import Plus from "../../../assets/plus.svg";
import Filter from "../../components/filter.button";
import Pagination from "../../components/pagination.component";
import SearchBar from "../../components/search-bar.input";
import TableDelete from "../../components/table-delete.button";
import TableEdit from "../../components/table-edit.button";
import { useConfirmationModalContext } from "../../confirmation.modal";
import { parseRoleValue } from "../../enums/roles.enum";
import { useNavbarContext } from "../../navbar";
import UsersService from "../../services/users.service";
import PaginationHeader from "../../types/pagination.header";
import PaginationRequest from "../../types/pagination.request";
import ResponseUserDTO from "../../types/users/response-user.dto";

const ListUsers: React.FC = () => {
  const navigate = useNavigate();
  const handleConfirmation = useConfirmationModalContext();
  const { setProps } = useNavbarContext();
  const [loading, setLoading] = useState<boolean>(true);
  const [users, setUsers] = useState<ResponseUserDTO[]>([]);
  const [pagination, setPagination] = useState<PaginationRequest>({});
  const [pageHeader, setPageHeader] = useState<PaginationHeader>({});

  useEffect(
    () =>
      setProps(() => ({
        title: "Usuários",
        action: (
          <Link
            to="/users/create"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-sm hover:opacity-90"
          >
            <Plus className="h-4 w-4" />
            Cadastrar Usuário
          </Link>
        ),
      })),
    [setProps],
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      UsersService.searchUsers(pagination)
        .then((response) => {
          setUsers(response.data);
          setPageHeader({
            current_page: Number(response.headers["x-current-page"]),
            total_pages: Number(response.headers["x-total-pages"]),
            page_size: Number(response.headers["x-page-size"]),
            total_elements: Number(response.headers["x-total-elements"]),
          });
        })
        .catch((error) =>
          handleConfirmation({
            title: "ERRO",
            description: `${error.response?.data?.message ?? error}`,
            onClick: () => navigate(0),
            onClose: () => navigate(0),
          }),
        )
        .finally(() => setLoading(false));
    }, 500);
    return () => clearTimeout(timer);
  }, [pagination]);

  const handleDelete = async (e: MouseEvent<HTMLButtonElement>) => {
    const id: UUIDTypes = e.currentTarget.id;

    handleConfirmation({
      title: "EXCLUIR",
      description: "Tem certeza de que deseja excluir?",
      onClick: async () => {
        await UsersService.deleteUser(id)
          .then(() =>
            setUsers((user) => user.filter((value) => value.id !== id)),
          )
          .catch((error) =>
            handleConfirmation({
              title: "ERRO",
              description: `${error.response?.data?.message ?? error}`,
            }),
          );
      },
    });
  };

  const handleChangeSearchBar = (
    e: ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => {
    const value = e.currentTarget.value;

    setPagination({
      ...pagination,
      page: 0,
      query: value,
    });
  };

  const handlePagination = useCallback((pagination: PaginationRequest) => {
    setPagination(pagination);
  }, []);

  return loading ? (
    <section className="flex grow shrink-0 items-center justify-center">
      <Ring color="#34C759" />
    </section>
  ) : (
    <section className="flex flex-col grow shrink-0 rounded-2xl border border-border bg-card shadow-card">
      <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
        <SearchBar value={pagination.query} onChange={handleChangeSearchBar} />
        <Filter />
      </div>
      <div className="flex grow shrink-0 w-px h-px min-w-full max-h-full overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-card">
            <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
              <th className="px-5 py-3 font-medium">Nome Completo</th>
              <th className="px-5 py-3 font-medium">E-Mail</th>
              <th className="px-5 py-3 font-medium">Função</th>
              <th className="w-12"></th>
              <th className="w-12"></th>
            </tr>
          </thead>
          <tbody>
            {users.length <= 0 ? (
              <tr className="border-t border-border">
                <td className="text-center" colSpan={5}>
                  <span className="px-5 py-3.5 text-muted-foreground">
                    Nenhum produto encontrado
                  </span>
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr
                  key={user.id.toString()}
                  className="h-px border-t border-border transition-colors hover:bg-accent/40"
                >
                  <td className="px-5 py-3.5 font-medium h-[inherit] max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">
                      {user.displayName}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-muted-foreground h-[inherit] max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">
                      {user.email}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-muted-foreground h-[inherit] max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">
                      {parseRoleValue(user.role.role)}
                    </div>
                  </td>
                  <TableEdit
                    id={user.id.toString()}
                    to="/users/edit"
                    state={user}
                  />
                  <TableDelete id={user.id.toString()} onClick={handleDelete} />
                </tr>
              ))
            )}
            <tr></tr>
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between border-t border-border px-5 py-3 text-xs text-muted-foreground">
        <span>
          {`Mostrando ${1 + 20 * pageHeader.current_page!} a ${20 * pageHeader.current_page! + pageHeader.page_size!} de ${pageHeader.total_elements} resultados`}
        </span>
        <Pagination
          currentPage={pageHeader.current_page!}
          totalPages={pageHeader.total_pages!}
          pagination={pagination}
          setPagination={handlePagination}
        />
      </div>
    </section>
  );
};

export default ListUsers;
