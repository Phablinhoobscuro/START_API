import { Request, Response, NextFunction } from "express";

export function permitir(...tiposPermitidos: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {

    // TEMPORÁRIO
    // depois virá do JWT
    const tipoUsuario = req.headers["tipo_usuario"] as string;

    if (!tipoUsuario) {
      return res.status(401).json({
        erro: "Tipo de usuário não informado",
      });
    }

    if (!tiposPermitidos.includes(tipoUsuario)) {
      return res.status(403).json({
        erro: "Sem permissão",
      });
    }

    next();
  };
}