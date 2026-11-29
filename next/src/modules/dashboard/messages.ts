import { defineMessages } from '@/modules/core/lib/i18n'

export const dashboardMessages = defineMessages(
  {
    home: 'Inicio',
    greeting: 'Hola, {name}',
    description: 'Este es el punto de partida de tu app. Reemplaza la acción de ejemplo por tu función principal.',
    demoTitle: 'Acción de ejemplo',
    demoBody:
      'Así funciona una función de pago: el backend descuenta {cost} crédito de tu saldo, hace el trabajo y responde con el saldo nuevo.',
    run: 'Ejecutar acción',
    costLabel: 'Cuesta {cost} crédito',
    done: 'Hecho. Te quedan {balance} créditos.',
    failed: 'La acción falló. No se descontaron créditos.',
    account: 'Tu cuenta',
    activity: 'Ver movimientos',
    plan: 'Plan',
    noPlan: 'Sin plan',
    managePlan: 'Gestionar',
    seePlans: 'Ver planes',
  },
  {
    home: 'Home',
    greeting: 'Hi, {name}',
    description: 'This is where your app starts. Replace the example action with your main feature.',
    demoTitle: 'Example action',
    demoBody:
      'This is how a paid feature works: the backend takes {cost} credit from your balance, does the work and answers with the new balance.',
    run: 'Run action',
    costLabel: 'Costs {cost} credit',
    done: 'Done. You have {balance} credits left.',
    failed: 'The action failed. No credits were taken.',
    account: 'Your account',
    activity: 'View activity',
    plan: 'Plan',
    noPlan: 'No plan',
    managePlan: 'Manage',
    seePlans: 'See plans',
  },
)
