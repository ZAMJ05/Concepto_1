import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import {
  addMonths,
  addYears,
  DEFAULT_RENEWAL_YEARS,
  MAINTENANCE_INTERVAL_MONTHS,
  supportsMaintenance,
  supportsRenewal,
} from "../src/lib/constants";

const prisma = new PrismaClient();

async function main() {
  const force =
    process.argv.includes("--force") || process.env.CONFIRM_SEED === "YES";
  if (!force) {
    console.error(
      "ABORTADO: db:seed BORRA todos los datos.\n" +
        "Si realmente quieres reiniciar demo, ejecuta:\n" +
        "  CONFIRM_SEED=YES npm run db:seed\n" +
        "o:\n" +
        "  npx tsx prisma/seed.ts --force\n" +
        "Para iniciar sin borrar usa: npm run db:init"
    );
    process.exit(1);
  }

  console.log("CONFIRMADO: se borraran todos los datos...");
  await prisma.activityLog.deleteMany();
  await prisma.maintenance.deleteMany();
  await prisma.assignment.deleteMany();
  await prisma.asset.deleteMany();
  await prisma.employee.deleteMany();
  await prisma.position.deleteMany();
  await prisma.user.deleteMany();

  const adminHash = await bcrypt.hash("admin123", 10);
  const userHash = await bcrypt.hash("user123", 10);

  await prisma.user.createMany({
    data: [
      {
        email: "admin@inventario.local",
        name: "Administrador",
        passwordHash: adminHash,
        role: "ADMIN",
      },
      {
        email: "consulta@inventario.local",
        name: "Usuario Consulta",
        passwordHash: userHash,
        role: "USER",
      },
    ],
  });

  const positions = await Promise.all([
    prisma.position.create({
      data: { name: "Operaciones", description: "Operaciones generales" },
    }),
    prisma.position.create({
      data: { name: "Administración", description: "Área administrativa" },
    }),
    prisma.position.create({
      data: { name: "Almacén", description: "Control de almacén e inventario" },
    }),
    prisma.position.create({
      data: { name: "Gerente", description: "Liderazgo de área" },
    }),
  ]);

  const employees = await Promise.all([
    prisma.employee.create({
      data: {
        name: "Ana García",
        email: "ana.garcia@empresa.com",
        department: "Administración",
        positionId: positions[1].id,
      },
    }),
    prisma.employee.create({
      data: {
        name: "Luis Pérez",
        email: "luis.perez@empresa.com",
        department: "Operaciones",
        positionId: positions[0].id,
      },
    }),
    prisma.employee.create({
      data: {
        name: "María López",
        email: "maria.lopez@empresa.com",
        department: "Almacén",
        positionId: positions[2].id,
      },
    }),
    prisma.employee.create({
      data: {
        name: "Carlos Ruiz",
        email: "carlos.ruiz@empresa.com",
        department: "Dirección",
        positionId: positions[3].id,
      },
    }),
  ]);

  const now = new Date();
  const buy = (yearsAgo: number, monthsAgo = 0) => {
    const d = new Date(now);
    d.setFullYear(d.getFullYear() - yearsAgo);
    d.setMonth(d.getMonth() - monthsAgo);
    return d;
  };

  type SeedAsset = {
    name: string;
    category: string;
    brand: string;
    model: string;
    serialNumber: string;
    inventoryNumber: string;
    status: string;
    purchaseDate: Date;
    location?: string;
    notes?: string;
  };

  const assetsData: SeedAsset[] = [
    {
      name: "Escritorio ejecutivo",
      category: "Mobiliario",
      brand: "OfficePro",
      model: "Desk-120",
      serialNumber: "MOB-DESK-001",
      inventoryNumber: "INV-MOB-001",
      status: "Activo",
      purchaseDate: buy(1, 2),
      location: "Oficina dirección",
      notes: "Escritorio principal",
    },
    {
      name: "Silla ergonómica",
      category: "Mobiliario",
      brand: "ErgoSit",
      model: "Comfort X",
      serialNumber: "MOB-SILLA-002",
      inventoryNumber: "INV-MOB-002",
      status: "Activo",
      purchaseDate: buy(0, 8),
      location: "Administración",
    },
    {
      name: "Taladro industrial",
      category: "Herramientas",
      brand: "Bosch",
      model: "GBH 2-26",
      serialNumber: "HER-TAL-010",
      inventoryNumber: "INV-HER-010",
      status: "Activo",
      purchaseDate: buy(2),
      location: "Taller",
    },
    {
      name: "Set de llaves",
      category: "Herramientas",
      brand: "Stanley",
      model: "Combo 40pz",
      serialNumber: "HER-LLA-011",
      inventoryNumber: "INV-HER-011",
      status: "Stock",
      purchaseDate: buy(0, 1),
      location: "Almacén",
    },
    {
      name: "Camioneta repartos",
      category: "Vehiculo",
      brand: "Toyota",
      model: "Hilux",
      serialNumber: "VEH-HIL-100",
      inventoryNumber: "INV-VEH-100",
      status: "Activo",
      purchaseDate: buy(3),
      location: "Estacionamiento",
      notes: "Uso operativo diario",
    },
    {
      name: "Uniforme operativo M",
      category: "Uniforme",
      brand: "WorkWear",
      model: "Polo M",
      serialNumber: "UNI-POL-020",
      inventoryNumber: "INV-UNI-020",
      status: "Stock",
      purchaseDate: buy(0, 2),
      location: "Almacén",
    },
    {
      name: "Resma papel carta",
      category: "Papeleria",
      brand: "Scribe",
      model: "Carta 500h",
      serialNumber: "PAP-RES-030",
      inventoryNumber: "INV-PAP-030",
      status: "Stock",
      purchaseDate: buy(0, 1),
      location: "Almacén papelería",
    },
    {
      name: "Extintor pasillo A",
      category: "Equipo de seguridad",
      brand: "Amerex",
      model: "ABC 10lb",
      serialNumber: "SEG-EXT-040",
      inventoryNumber: "INV-SEG-040",
      status: "Activo",
      purchaseDate: buy(1, 6),
      location: "Planta 1 · Pasillo A",
    },
    {
      name: "Refrigerador cafetería",
      category: "Electrodomestico",
      brand: "Mabe",
      model: "RMA300",
      serialNumber: "ELE-REF-050",
      inventoryNumber: "INV-ELE-050",
      status: "Activo",
      purchaseDate: buy(2, 3),
      location: "Cafetería",
    },
    {
      name: "Archivero metálico",
      category: "Material de oficina",
      brand: "OfficeMax",
      model: "4 cajones",
      serialNumber: "MAT-ARC-060",
      inventoryNumber: "INV-MAT-060",
      status: "Activo",
      purchaseDate: buy(4),
      location: "Administración",
    },
    {
      name: "Compresor de aire",
      category: "Maquinaria",
      brand: "Ingersoll",
      model: "SSR-15",
      serialNumber: "MAQ-COM-070",
      inventoryNumber: "INV-MAQ-070",
      status: "Reparacion",
      purchaseDate: buy(5),
      location: "Planta producción",
      notes: "Fuga en manguera",
    },
    {
      name: "Guantes de nitrilo",
      category: "Consumibles",
      brand: "SafeHand",
      model: "Caja 100",
      serialNumber: "CON-GUA-080",
      inventoryNumber: "INV-CON-080",
      status: "Stock",
      purchaseDate: buy(0, 1),
      location: "Almacén",
    },
    {
      name: "Mesa sala juntas",
      category: "Mobiliario",
      brand: "OfficePro",
      model: "Conf-8",
      serialNumber: "MOB-MESA-003",
      inventoryNumber: "INV-MOB-003",
      status: "Inactivo",
      purchaseDate: buy(6),
      location: "Bodega",
      notes: "Pendiente de reacondicionar",
    },
    {
      name: "Escritorio baja",
      category: "Mobiliario",
      brand: "Genérico",
      model: "Basic",
      serialNumber: "MOB-BAJA-099",
      inventoryNumber: "INV-MOB-099",
      status: "Baja",
      purchaseDate: buy(8),
      notes: "Fin de vida útil",
    },
    {
      name: "Escritorio sin asignar",
      category: "Mobiliario",
      brand: "OfficePro",
      model: "Desk-100",
      serialNumber: "MOB-DESK-005",
      inventoryNumber: "INV-MOB-005",
      status: "Activo",
      purchaseDate: buy(0, 3),
      location: "Sala abierta",
      notes: "Activo sin asignar",
    },
  ];

  const assets: Array<{
    id: string;
    name: string;
    serialNumber: string;
    category: string;
    purchaseDate: Date;
  }> = [];

  for (const a of assetsData) {
    const asset = await prisma.asset.create({
      data: {
        ...a,
        renewalDate: supportsRenewal(a.category)
          ? addYears(a.purchaseDate, DEFAULT_RENEWAL_YEARS)
          : null,
      },
    });
    assets.push(asset);
    await prisma.activityLog.create({
      data: {
        assetId: asset.id,
        action: "Alta",
        details: `Activo ${asset.name} registrado con estado ${a.status}`,
      },
    });
  }

  const assign = async (
    assetSerial: string,
    employeeEmail: string,
    monthsAgo = 0
  ) => {
    const asset = assets.find((x) => x.serialNumber === assetSerial)!;
    const employee = employees.find((e) => e.email === employeeEmail)!;
    const assignedAt = new Date();
    assignedAt.setMonth(assignedAt.getMonth() - monthsAgo);
    await prisma.assignment.create({
      data: { assetId: asset.id, employeeId: employee.id, assignedAt },
    });
    await prisma.activityLog.create({
      data: {
        assetId: asset.id,
        action: "Asignación",
        details: `${asset.name} asignado a ${employee.name}`,
      },
    });
  };

  await assign("MOB-DESK-001", "carlos.ruiz@empresa.com", 10);
  await assign("MOB-SILLA-002", "ana.garcia@empresa.com", 8);
  await assign("HER-TAL-010", "luis.perez@empresa.com", 12);
  await assign("VEH-HIL-100", "luis.perez@empresa.com", 20);
  await assign("SEG-EXT-040", "maria.lopez@empresa.com", 6);
  await assign("ELE-REF-050", "maria.lopez@empresa.com", 4);
  await assign("MAT-ARC-060", "ana.garcia@empresa.com", 18);

  const oldAsset = assets.find((x) => x.serialNumber === "MOB-BAJA-099")!;
  const past = new Date();
  past.setFullYear(past.getFullYear() - 1);
  const pastEnd = new Date(past);
  pastEnd.setMonth(pastEnd.getMonth() + 6);
  await prisma.assignment.create({
    data: {
      assetId: oldAsset.id,
      employeeId: employees[3].id,
      assignedAt: past,
      unassignedAt: pastEnd,
      notes: "Asignación histórica antes de baja",
    },
  });

  for (const asset of assets.filter((a) => supportsMaintenance(a.category))) {
    let next = addMonths(asset.purchaseDate, MAINTENANCE_INTERVAL_MONTHS);
    while (next < now) {
      const completed = new Date(next);
      await prisma.maintenance.create({
        data: {
          assetId: asset.id,
          scheduledDate: next,
          completedDate: completed,
          status: "Completado",
          notes: "Mantenimiento preventivo",
        },
      });
      next = addMonths(next, MAINTENANCE_INTERVAL_MONTHS);
    }
    await prisma.maintenance.create({
      data: {
        assetId: asset.id,
        scheduledDate: next,
        status:
          next <= addMonths(now, 1) ? "Próximo" : "Pendiente",
        notes: `Mantenimiento cada ${MAINTENANCE_INTERVAL_MONTHS} meses`,
      },
    });
  }

  console.log("Seed completado.");
  console.log("Credenciales iniciales (cámbialas después del primer acceso):");
  console.log("  Admin -> admin@inventario.local / admin123");
  console.log("  User  -> consulta@inventario.local / user123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
