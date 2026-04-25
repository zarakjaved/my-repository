import { prisma } from '@/lib/prisma';

export default async function DashboardPage() {
  const [contacts, deals, tasks, openValue] = await Promise.all([
    prisma.contact.count(),
    prisma.deal.count(),
    prisma.task.count({ where: { status: { not: 'DONE' } } }),
    prisma.deal.aggregate({
      _sum: { valueCents: true },
      where: { stage: { in: ['LEAD', 'QUALIFIED', 'PROPOSAL', 'NEGOTIATION'] } }
    })
  ]);

  return (
    <div className="grid">
      <article className="card">
        <h3>Contacts</h3>
        <strong>{contacts}</strong>
      </article>
      <article className="card">
        <h3>Deals</h3>
        <strong>{deals}</strong>
      </article>
      <article className="card">
        <h3>Open Tasks</h3>
        <strong>{tasks}</strong>
      </article>
      <article className="card">
        <h3>Pipeline Value</h3>
        <strong>${((openValue._sum.valueCents ?? 0) / 100).toLocaleString()}</strong>
      </article>
    </div>
  );
}
