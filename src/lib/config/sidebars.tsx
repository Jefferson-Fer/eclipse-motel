import type { IconName } from '@/components/icons';
import type { TypeProfile } from '@/generated/prisma/enums';

export type SidebarLink = {
  title: string;
  url: string;
  icon: IconName;
  hideTo?: TypeProfile[];
};

export type NewSidebarLink = {
  title: string;
  url: string;
  isActive?: boolean;
  icon?: IconName;
  hideTo?: TypeProfile[];
  items?: SidebarLink[];
};

export const sidebarAres: NewSidebarLink[] = [
  {
    title: 'Dashboard',
    url: '/',
    icon: 'home',
  },
  {
    title: 'Financeiro',
    url: '/',
    icon: 'finance',
    items: [
      {
        title: 'Despesas',
        url: '/financeiro/despesas',
        icon: 'expense',
      },
      {
        title: 'Faturamento',
        url: '/financeiro/faturamento',
        icon: 'creditCard',
      },
      {
        title: 'Receitas',
        url: '/financeiro/receitas',
        icon: 'revenues',
      },
    ],
  },
  {
    title: 'Produtos',
    url: '#',
    icon: 'products',
    items: [
      {
        title: 'Listagem',
        url: '/produtos',
        icon: 'list',
      },
      {
        title: 'Categorias',
        url: '/produtos/categorias',
        icon: 'categories',
      },
    ],
  },
  {
    title: 'Relatórios',
    url: '#',
    icon: 'reports',
    items: [
      {
        title: 'Ocupacao',
        url: '/relatorios/ocupacao',
        icon: 'availableRoom',
      },
      {
        title: 'Produtos',
        url: '/relatorios/produtos',
        icon: 'products',
      },
    ],
  },
  {
    title: 'Usuários',
    url: '#',
    icon: 'user',
    items: [
      {
        title: 'Listagem',
        url: '/users',
        icon: 'list',
      },
      {
        title: 'Cadastro',
        url: '/users/cadastro',
        icon: 'addUser',
      },
    ],
  },
  {
    title: 'Tarifas',
    url: '/tarifas',
    icon: 'tariffs',
  },
];

export const sidebarUser: NewSidebarLink[] = [
  {
    title: 'Dashboard',
    url: '/',
    icon: 'home',
  },
  {
    title: 'Comandas',
    url: '/comandas',
    icon: 'order',
  },
  {
    title: 'Despesas',
    url: '/despesas',
    icon: 'expense',
  },
  {
    title: 'Produtos',
    url: '/produtos',
    icon: 'products',
  },
  {
    title: 'Quartos',
    url: '/quartos',
    icon: 'room',
    items: [
      {
        title: 'Lista',
        url: '/quartos',
        icon: 'list',
      },
      {
        title: 'Disponiveis',
        url: '/quartos/disponiveis',
        icon: 'availableRoom',
      },
      {
        title: 'Ocupados',
        url: '/quartos/ocupados',
        icon: 'occupiedRoom',
      },
    ],
  },
  {
    title: 'Reservas',
    url: '/reservas',
    icon: 'reservations',
    items: [
      {
        title: 'Lista',
        url: '/reservas',
        icon: 'list',
      },
      {
        title: 'Ativas',
        url: '/reservas/ativas',
        icon: 'activeReservation',
      },
      {
        title: 'Check-in',
        url: '/reservas/check-in',
        icon: 'checkInReservation',
      },
    ],
  },
];

export const sidebarSetting: SidebarLink[] = [
  {
    title: 'Perfil',
    url: 'configuracoes/perfil',
    icon: 'user',
  },
  {
    title: 'Dados',
    url: 'configuracoes/dados',
    icon: 'backup',
  },
];
