import { prisma } from "../prisma";

const HORA = /^([01]\d|2[0-3]):[0-5]\d$/;
const DIAS = ["DOMINGO", "SEGUNDA", "TERCA", "QUARTA", "QUINTA", "SEXTA", "SABADO"];

export class ScheduleService {
  list(dia?: string) {
    return prisma.schedule.findMany({
      where: dia ? { dias: { has: dia as any } } : {},
      include: {
        route: true,
        bus: true,
        driver: { include: { user: { select: { name: true } } } },
      },
      orderBy: { horaSaida: "asc" },
    });
  }

  async create(data: any) {
    const { routeId, busId, driverId, dias, horaSaida, horaChegada } = data;
    if (!routeId || !busId || !driverId || !Array.isArray(dias) || dias.length === 0) {
      throw { status: 400, message: "Informe rota, ônibus, motorista e dias" };
    }
    if (!dias.every((d: string) => DIAS.includes(d))) {
      throw { status: 400, message: "Dia inválido" };
    }
    if (!HORA.test(horaSaida) || !HORA.test(horaChegada)) {
      throw { status: 400, message: "Horário deve ser HH:mm, ex: 07:30" };
    }
    try {
      return await prisma.schedule.create({
        data: { routeId, busId, driverId, dias, horaSaida, horaChegada },
      });
    } catch {
      throw { status: 400, message: "Rota, ônibus ou motorista não encontrado" };
    }
  }

  async createRoute({ nome, origem, destino }: any) {
    if (!nome || !origem || !destino) {
      throw { status: 400, message: "Informe nome, origem e destino" };
    }
    return prisma.route.create({ data: { nome, origem, destino } });
  }

  async createBus({ placa, modelo, capacidade }: any) {
    if (!placa) throw { status: 400, message: "Informe a placa" };
    return prisma.bus.create({ data: { placa, modelo, capacidade } });
  }
}

