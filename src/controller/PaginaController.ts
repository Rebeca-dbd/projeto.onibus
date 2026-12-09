import { Request, Response } from "express";
import { PaginaService } from "../service/PaginaService";

const paginaService = new PaginaService();

export class PaginaController {
  async criar(req: Request, res: Response) {
    try {
      const { titulo, conteudo, categoriaId } = req.body;
      const pagina = await paginaService.criar(
        { titulo, conteudo, categoriaId },
        (req as any).usuario.id,
      );
      return res.status(201).json(pagina);
    } catch (erro: any) {
      return res.status(erro.status || 500).json({ erro: erro.message });
    }
  }
  async listar(req: Request, res: Response) {
    try {
      const { categoriaId, autorId } = req.query;
      const paginas = await paginaService.listar({
        categoriaId: categoriaId as string | undefined,
        autorId: autorId as string | undefined,
      });
      return res.json(paginas);
    } catch (erro: any) {
      return res.status(erro.status || 500).json({ erro: erro.message });
    }
  }

  async buscar(req: Request, res: Response) {
    const { id }: any = req.params.id;
    try {
      const pagina = await paginaService.buscar(id);
      return res.json(pagina);
    } catch (erro: any) {
      return res.status(erro.status || 500).json({ erro: erro.message });
    }
  }
}
