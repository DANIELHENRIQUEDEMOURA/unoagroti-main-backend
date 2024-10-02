import Usuario from "./usuario";
import Permissao from "./permissao";

type GrupoUsuario = {
	// Atributos
	id: number;
	descricao: string;
	createdAt: Date;
	updatedAt: Date;

	// Relações
	usuarios: Usuario[];
	permissoes: Permissao[];

	// Métodos
	getUsuarios(): Promise<Usuario[]>;
	setUsuarios(value: number[]): Promise<void>;
	getPermissoes(): Promise<Permissao[]>;
	setPermissoes(value: number[]): Promise<void>;
	save(): Promise<GrupoUsuario>;
	destroy(): Promise<void>;
};

export default GrupoUsuario;
