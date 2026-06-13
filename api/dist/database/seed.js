"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const dotenv = require("dotenv");
dotenv.config();
const typeorm_1 = require("typeorm");
const bcrypt = require("bcrypt");
const user_entity_1 = require("../modules/users/user.entity");
const campaign_entity_1 = require("../modules/campaigns/campaign.entity");
const point_entity_1 = require("../modules/points/point.entity");
const awareness_entity_1 = require("../modules/awareness/awareness.entity");
const AppDataSource = new typeorm_1.DataSource({
    type: 'postgres',
    url: process.env.DATABASE_URL,
    entities: [user_entity_1.User, campaign_entity_1.Campaign, point_entity_1.CollectionPoint, awareness_entity_1.AwarenessArticle],
    synchronize: true,
});
async function seed() {
    await AppDataSource.initialize();
    console.log('🔌 Conectado ao banco de dados');
    const userRepo = AppDataSource.getRepository(user_entity_1.User);
    const campaignRepo = AppDataSource.getRepository(campaign_entity_1.Campaign);
    const pointRepo = AppDataSource.getRepository(point_entity_1.CollectionPoint);
    const articleRepo = AppDataSource.getRepository(awareness_entity_1.AwarenessArticle);
    const existingUsers = await userRepo.count();
    if (existingUsers === 0) {
        const users = [
            {
                name: 'Admin Coleta',
                email: 'admin@coletapet.org',
                password: 'Admin@2026!',
                role: user_entity_1.UserRole.ADMIN,
            },
            {
                name: 'Maria Voluntária',
                email: 'maria@email.com',
                password: 'Senha123!',
                role: user_entity_1.UserRole.VOLUNTEER,
            },
            {
                name: 'João Doador',
                email: 'joao@email.com',
                password: 'Senha123!',
                role: user_entity_1.UserRole.VOLUNTEER,
            },
        ];
        const createdUsers = [];
        for (const u of users) {
            const passwordHash = await bcrypt.hash(u.password, 10);
            const user = userRepo.create({ name: u.name, email: u.email, passwordHash, role: u.role });
            createdUsers.push(await userRepo.save(user));
            console.log(`✅ Usuário criado: ${u.email}`);
        }
        const existingPoints = await pointRepo.count();
        if (existingPoints === 0) {
            const point = pointRepo.create({
                name: 'Paróquia Santo Antônio',
                description: 'Ponto oficial de coleta de ração e acessórios para pets. Toda doação vai diretamente para animais em situação de vulnerabilidade da região.',
                address: 'Rua Santo Antônio, 123',
                neighborhood: 'Centro',
                city: 'São Paulo',
                phone: '(11) 9xxxx-xxxx',
                openingHours: {
                    segunda: '08:00–12:00 e 14:00–18:00',
                    terca: '08:00–12:00 e 14:00–18:00',
                    quarta: '08:00–12:00',
                    quinta: '08:00–12:00 e 14:00–18:00',
                    sexta: '08:00–12:00',
                    sabado: '08:00–12:00',
                    domingo: 'Após as missas (08:00 e 10:00)',
                },
                acceptedItems: ['ração seca', 'ração úmida', 'petiscos', 'coleiras', 'brinquedos', 'casinhas', 'cobertores'],
            });
            await pointRepo.save(point);
            console.log('✅ Ponto de coleta criado: Paróquia Santo Antônio');
        }
        const existingCampaigns = await campaignRepo.count();
        if (existingCampaigns === 0) {
            const admin = createdUsers[0];
            const campaigns = [
                {
                    title: 'Campanha de Vacinação Antirrábica 2026',
                    description: 'Traga seu cão ou gato para vacinação gratuita contra a raiva. Evento realizado no salão paroquial com veterinários voluntários. Traga a carteirinha de vacinação do seu pet. Atendimento por ordem de chegada, limite de 100 animais por dia.',
                    type: campaign_entity_1.CampaignType.VACCINATION,
                    startDate: '2026-07-05',
                    endDate: '2026-07-05',
                    location: 'Paróquia Santo Antônio — Salão Paroquial',
                    isActive: true,
                },
                {
                    title: 'Inverno Solidário: Arrecadação de Ração',
                    description: 'Durante o inverno, os animais abandonados precisam de mais cuidado e alimentação. Doe ração seca ou úmida nos pontos de coleta. Toda contribuição, por menor que seja, faz diferença na vida de um animal. Aceitamos também cobertores e roupinhas para cães pequenos.',
                    type: campaign_entity_1.CampaignType.COLLECTION,
                    startDate: '2026-06-21',
                    endDate: '2026-08-31',
                    location: 'Paróquia Santo Antônio e pontos parceiros',
                    isActive: true,
                },
                {
                    title: 'Dica: Mantenha seu pet hidratado no verão',
                    description: 'Com o calor intenso do verão, cães e gatos precisam de água fresca disponível o dia todo. Aprenda como identificar sinais de desidratação: nariz seco, gengivas pálidas, olhos fundos e letargia. Ofereça água em múltiplos pontos da casa, troque-a pelo menos duas vezes ao dia e evite passeios nos horários mais quentes (das 10h às 16h).',
                    type: campaign_entity_1.CampaignType.CARE_TIP,
                    startDate: '2026-06-01',
                    endDate: null,
                    location: null,
                    isActive: true,
                },
            ];
            for (const c of campaigns) {
                const campaign = campaignRepo.create({ ...c, createdBy: admin, createdById: admin.id });
                await campaignRepo.save(campaign);
                console.log(`✅ Campanha criada: ${c.title}`);
            }
        }
        const existingArticles = await articleRepo.count();
        if (existingArticles === 0) {
            const articles = [
                {
                    title: 'Alimentação saudável para cães: o que você precisa saber',
                    content: 'A alimentação adequada é fundamental para a saúde e longevidade do seu cão. Cães adultos de porte médio devem ser alimentados 2 vezes ao dia, com ração de qualidade adequada ao seu porte e fase de vida. Evite oferecer alimentos humanos como chocolate, uva, cebola, alho e alimentos muito salgados, que são tóxicos para cães. Sempre deixe água fresca disponível. Consulte seu veterinário para determinar a quantidade ideal de ração para o peso e nível de atividade do seu pet.',
                    category: awareness_entity_1.ArticleCategory.DOG,
                    breedSpecific: null,
                    tags: ['alimentação', 'saúde', 'nutrição', 'cães'],
                },
                {
                    title: 'Como cuidar de gatos dentro de casa',
                    content: 'Gatos domésticos vivem muito mais quando mantidos em ambiente interno — até 15 anos ou mais, contra 5 a 7 anos de gatos que saem para a rua. Crie um ambiente enriquecido com arranhadores, brinquedos e prateleiras em diferentes alturas para estimular o comportamento natural do felino. A caixa de areia deve ser limpa diariamente e posicionada longe do comedouro. Gatos precisam de água corrente ou fontes, pois tendem a beber pouco água de tigelas paradas.',
                    category: awareness_entity_1.ArticleCategory.CAT,
                    breedSpecific: null,
                    tags: ['gatos', 'ambiente', 'bem-estar', 'saúde'],
                },
                {
                    title: 'Sinais de que seu pet precisa de atenção veterinária urgente',
                    content: 'Alguns sintomas indicam emergência e não devem ser ignorados: dificuldade para respirar, vômitos ou diarreia repetidos, letargia extrema, recusa de alimento por mais de 24 horas, inchaço abdominal súbito, convulsões, sangramento, e dificuldade de urinar. Se você observar qualquer um desses sinais, procure um veterinário imediatamente. O diagnóstico precoce salva vidas.',
                    category: awareness_entity_1.ArticleCategory.GENERAL,
                    breedSpecific: null,
                    tags: ['veterinário', 'saúde', 'emergência', 'sintomas'],
                },
                {
                    title: 'Cuidados com cães de raças braquicefálicas',
                    content: 'Raças como Bulldog, Pug, Shih Tzu e Boston Terrier possuem focinho curto que dificulta a respiração. Esses cães são muito sensíveis ao calor e nunca devem ser expostos a altas temperaturas. Evite exercícios intensos, especialmente em dias quentes. Sinais de problema respiratório incluem ronco excessivo, respiração ofegante mesmo em repouso e intolerância a exercícios. A cirurgia para corrigir narinas estreitas é comum e melhora muito a qualidade de vida desses animais.',
                    category: awareness_entity_1.ArticleCategory.DOG,
                    breedSpecific: 'Bulldog, Pug, Shih Tzu, Boston Terrier',
                    tags: ['raças', 'braquicefálicos', 'saúde', 'respiração'],
                },
                {
                    title: 'Guia de vacinação para cães e gatos',
                    content: 'A vacinação é a principal forma de prevenir doenças graves. Para cães, as vacinas essenciais incluem: V8 ou V10 (cinomose, parvovirose, hepatite, leptospirose e outras), vacina antirrábica e, em regiões de risco, vacina contra leishmaniose. Para gatos: tríplice felina (rinotraqueíte, calicivírus, panleucopenia) e antirrábica. Filhotes iniciam a vacinação com 45 a 60 dias e precisam de reforços. Adultos devem ser vacinados anualmente. Guarde sempre a carteira de vacinação do seu pet.',
                    category: awareness_entity_1.ArticleCategory.GENERAL,
                    breedSpecific: null,
                    tags: ['vacinação', 'prevenção', 'saúde', 'filhotes'],
                },
            ];
            for (const a of articles) {
                const article = articleRepo.create(a);
                await articleRepo.save(article);
                console.log(`✅ Artigo criado: ${a.title}`);
            }
        }
    }
    else {
        console.log('ℹ️  Dados já existem no banco. Nenhuma inserção realizada.');
    }
    await AppDataSource.destroy();
    console.log('🎉 Seed concluído com sucesso!');
}
seed().catch((err) => {
    console.error('❌ Erro no seed:', err);
    process.exit(1);
});
//# sourceMappingURL=seed.js.map