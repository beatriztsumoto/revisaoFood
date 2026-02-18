import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.food.createMany({
        data: [
            {
                name: 'pizza margherita',
                description: 'Massa fina, molho de tomate, mussarela e manjericão',
                price: 20.9,
                category: 'prato principal',
                available: true,
            },
            {
                name: 'bruschetta',
                description: 'Pão italiano tostado com tomate, alho e manjericão',
                price: 18.0,
                category: 'entrada',
                available: true,
            },
            {
                name: 'Tiramisu',
                description: 'Sobremesa italiana com café e mascarpone',
                price: 22.5,
                category: 'sobremesa',
                available: true,
            },
            {
                name: 'Suco de manga',
                description: 'Suco natural de mamnga 500ml',
                price: 12.0,
                category: 'bebida',
                available: true,
            },
            {
                name: 'risoto de limão siciliano',
                description: 'Risoto cremoso com toque cítrico de limão siciliano',
                price: 58.0,
                category: 'prato principal',
                available: false,
            },
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });