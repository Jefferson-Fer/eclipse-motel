export const AresNavigation = [
  { key: 'dashboard', label: 'Dashboard', href: '/ares' },

  { key: 'users', label: 'Usuários', href: '/ares/users' },
  { key: 'signup', label: 'Cadastro', href: '/ares/users/cadastro' },

  { key: 'financial', label: 'Financeiro', href: '/ares/financeiro' },
  { key: 'financial-expenses', label: 'Despesas', href: '/ares/financeiro/despesas' },
  { key: 'financial-invoicing', label: 'Faturamento', href: '/ares/financeiro/faturamento' },
  { key: 'financial-revenues', label: 'Receitas', href: '/ares/financeiro/receitas' },

  { key: 'products', label: 'Produtos', href: '/ares/produtos' },
  { key: 'products-categories', label: 'Categorias', href: '/ares/produtos/categorias' },

  { key: 'reports-occupation', label: 'Relatório Ocupacao', href: '/ares/relatorios/ocupacao' },
  { key: 'reports-products', label: 'Relatório Produtos', href: '/ares/relatorios/produtos' },

  { key: 'tariffs', label: 'Tarifas', href: '/ares/tarifas' },
];

export const ContaNavigation = [
  { key: 'dashboard', label: 'Dashboard', href: '/conta' },

  { key: 'room', label: 'Quartos', href: '/conta/quartos' },
  { key: 'occupied-room', label: 'Ocupados', href: '/conta/quartos/ocupados' },
  { key: 'available-room', label: 'Disponiveis', href: '/conta/quartos/disponiveis' },

  { key: 'orders', label: 'Comandas', href: '/conta/comandas' },
  { key: 'expenses', label: 'Despesas', href: '/conta/despesas' },
  { key: 'products', label: 'Produtos', href: '/conta/produtos' },

  { key: 'reservations', label: 'Reservas', href: '/conta/reservas' },
  { key: 'active-reservations', label: 'Ativas', href: '/conta/reservas/ativas' },
  { key: 'checkin-reservations', label: 'Check-in', href: '/conta/reservas/check-in' },
];
