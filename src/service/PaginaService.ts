import { prisma } from "../prisma";

export class PaginaService {
  async criar(
    dados: { titulo: string; conteudo: string; categoriaId?: string },
    usuarioId: string,
  ) {
    return prisma.pagina.create({
      data: { ...dados, autorId: usuarioId },
    });
  }

  async listar(filtros?: { categoriaId?: string; autorId?: string }) {
    return prisma.pagina.findMany({
      where: filtros,
      orderBy: { createdAt: "desc" },
    });
  }

  async buscar(id: string) {
    const pagina = await prisma.pagina.findUnique({
      where: { id },
    });

    if (!pagina) {
      throw Object.assign(new Error("Página não encontrada"), { status: 404 });
    }

    return pagina;
  }
}
