import { prisma } from "../prisma";

const comRota = { route: true, bus: true };

export class ProfileService {
  async get(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        endereco: true,
        fotoUrl: true,
        student: { select: { matricula: true, curso: true } },
        driver: { select: { licensePlate: true, schedules: { include: comRota } } },
        adminProfile: { select: { cargo: true } },
        enrollments: { include: { schedule: { include: comRota } } },
      },
    });
    if (!user) throw { status: 404, message: "Usuário não encontrado" };

    const naoLidas = await prisma.notification.count({ where: { userId, lida: false } });
    const { enrollments, ...dados } = user;
    const tipo = user.driver ? "MOTORISTA" : user.student ? "ALUNO" : user.adminProfile ? "ADMIN" : "USUARIO";
    const rotas = user.driver ? user.driver.schedules : enrollments.map((e) => e.schedule);

    return { ...dados, tipo, rotas, notificacoesNaoLidas: naoLidas };
  }

  async update(userId: string, data: any) {
    const { name, endereco, fotoUrl } = data;
    if (name !== undefined && !String(name).trim()) {
      throw { status: 400, message: "Nome não pode ficar vazio" };
    }
    return prisma.user.update({
      where: { id: userId },
      data: { name, endereco, fotoUrl },
      select: { id: true, name: true, email: true, endereco: true, fotoUrl: true },
    });
  }

  listNotifications(userId: string) {
    return prisma.notification.findMany({
      where: { userId },
      include: { route: { select: { nome: true } } },
      orderBy: { createdAt: "desc" },
    });
  }

  async markAsRead(userId: string, id: number) {
    const res = await prisma.notification.updateMany({ where: { id, userId }, data: { lida: true } });
    if (res.count === 0) throw { status: 404, message: "Notificação não encontrada" };
    return { message: "Marcada como lida" };
  }

  async enroll(userId: string, scheduleId: number) {
    try {
      await prisma.enrollment.create({ data: { userId, scheduleId } });
    } catch {
      throw { status: 400, message: "Viagem não encontrada ou você já está inscrito" };
    }
    return { message: "Inscrição feita" };
  }

  async unenroll(userId: string, scheduleId: number) {
    await prisma.enrollment.deleteMany({ where: { userId, scheduleId } });
    return { message: "Inscrição removida" };
  }

  async notifyRoute({ routeId, titulo, mensagem }: any) {
    if (!routeId || !titulo || !mensagem) {
      throw { status: 400, message: "Informe rota, título e mensagem" };
    }
    const viagens = await prisma.schedule.findMany({
      where: { routeId },
      select: { driver: { select: { userId: true } }, enrollments: { select: { userId: true } } },
    });
    const ids = new Set<string>();
    viagens.forEach((v) => {
      ids.add(v.driver.userId);
      v.enrollments.forEach((e) => ids.add(e.userId));
    });
    await prisma.notification.createMany({
      data: Array.from(ids).map((userId) => ({ userId, routeId, titulo, mensagem })),
    });
    return { message: `Aviso enviado para ${ids.size} pessoa(s)` };
  }
}
