import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import 'dotenv/config';

const prisma = new PrismaClient();

async function main() {
    const emailAdmin = process.env.EMAIL_ADMIN;
    const senhaAdmin = process.env.SENHA_ADMIN;

    const emailVendedor1 = process.env.EMAIL_VENDEDOR1;
    const senhaVendedor1 = process.env.SENHA_VENDEDOR1;

    const emailVendedor2 = process.env.EMAIL_VENDEDOR2;
    const senhaVendedor2 = process.env.SENHA_VENDEDOR2;

    if (!emailAdmin || !senhaAdmin || !emailVendedor1 || !senhaVendedor1 || !emailVendedor2 || !senhaVendedor2) {
        throw new Error('Os dados devem estar configurados no .env');
    }
    const senhaAdminHash = await bcrypt.hash(senhaAdmin, 10);
    const senhaVendedor1Hash = await bcrypt.hash(senhaVendedor1, 10);
    const senhaVendedor2Hash = await bcrypt.hash(senhaVendedor2, 10);

    await prisma.usuario.upsert({
        where: { email: emailAdmin },
        update: {},
        create: {
            nome: 'Administrador',
            email: emailAdmin,
            senhaHash: senhaAdminHash,
            papel: 'admin',
        },
    });


    const vendedor1 = await prisma.usuario.upsert({
        where: { email: emailVendedor1 },
        update: {},
        create: {
            nome: 'Vendedor 1',
            email: emailVendedor1,
            senhaHash: senhaVendedor1Hash,
            papel: 'vendedor',
        },
    });


    const vendedor2 = await prisma.usuario.upsert({
        where: { email: emailVendedor2 },
        update: {},
        create: {
            nome: 'Vendedor 2',
            email: emailVendedor2,
            senhaHash: senhaVendedor2Hash,
            papel: 'vendedor',
        },
    });


    const vendas = [
        { cliente: 'João Silva', valor: 150.00, vendedorId: vendedor1.id },
        { cliente: 'Maria Souza', valor: 230.50, vendedorId: vendedor1.id },
        { cliente: 'Pedro Santos', valor: 89.90, vendedorId: vendedor1.id },
        { cliente: 'Ana Oliveira', valor: 450.00, vendedorId: vendedor1.id },
        { cliente: 'Carlos Lima', valor: 120.00, vendedorId: vendedor1.id },

        { cliente: 'Fernanda Costa', valor: 320.00, vendedorId: vendedor2.id },
        { cliente: 'Lucas Martins', valor: 175.50, vendedorId: vendedor2.id },
        { cliente: 'Juliana Alves', valor: 560.00, vendedorId: vendedor2.id },
        { cliente: 'Rafael Pereira', valor: 99.90, vendedorId: vendedor2.id },
        { cliente: 'Camila Rocha', valor: 280.00, vendedorId: vendedor2.id },
    ];


    await prisma.venda.createMany({
        data: vendas.map((venda) => ({
            ...venda,
            data: new Date(),
        })),
    });

    console.log('Seed executado com sucesso!');
    console.log('1 administrador criado/verificado.');
    console.log('2 vendedores criados/verificados.');
    console.log('10 vendas cadastradas.');
}

main()
    .catch((error) => {
        console.error('Erro ao executar Seed:', error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
});