export enum PermissaoUsuarioEnum {
	VISUALIZAR = "VISUALIZAR_USUARIO",
	CRIAR = "CRIAR_USUARIO",
	EXCLUIR = "EXCLUIR_USUARIO",
}

export enum PermissaoGrupoUsuarioEnum {
	VISUALIZAR = "VISUALIZAR_GRUPO_USUARIO",
	CRIAR = "CRIAR_GRUPO_USUARIO",
	EXCLUIR = "EXCLUIR_GRUPO_USUARIO",
}

export type PermissaoEnum = PermissaoUsuarioEnum | PermissaoGrupoUsuarioEnum;
