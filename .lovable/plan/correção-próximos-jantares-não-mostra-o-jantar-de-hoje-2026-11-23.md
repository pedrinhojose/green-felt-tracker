# Correção: "Próximos Jantares" não mostra o jantar de hoje

## Diagnóstico (confirmado com os dados reais)

O card **Próximos Jantares** do dashboard mostra apenas 3 jantares (30/11, 07/12, 14/12) porque o jantar de hoje (23/11, anfitrião DANIEL, status "Agendado") está sendo descartado pelo filtro.

Causa: em `src/components/UpcomingDinnerCard.tsx`, o filtro usa `isAfter(scheduledDate, new Date())`. A data do jantar está gravada como meia-noite de hoje (03:00 UTC = 00:00 no horário local). Como agora já passou da meia-noite, o horário exato do jantar é considerado "passado" e o jantar de hoje some da lista — mesmo a partida ainda estando para acontecer hoje.

A tela de escala de jantares (`HostScheduleCard.tsx`) já trata "hoje" corretamente (compara por dia e destaca o jantar de hoje); só o card do dashboard tem o filtro por horário exato.

## O que será feito

1. **Corrigir o filtro em `UpcomingDinnerCard.tsx`**: comparar por dia corrido em vez de horário exato — incluir jantares de hoje ou futuros (ex.: `!isBefore(data, startOfToday())`), usando o parsing de data local do projeto (`parseLocalDate`) para evitar deslocamento de fuso. Jantares cancelados continuam fora.
2. **Resultado esperado**: o card passa a mostrar 4 jantares — 23/11 (hoje, DANIEL), 30/11, 07/12 e 14/12 — até o fim do dia de hoje.
3. **Verificação**: typecheck + conferência visual do card no dashboard do preview.

## Fora de escopo

- Nenhum dado do banco será alterado (as datas gravadas estão corretas).
- Nenhuma mudança na tela de escala de jantares, que já funciona corretamente.
