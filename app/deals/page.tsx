import { DealStage } from '@prisma/client';
import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';

async function createDeal(formData: FormData) {
  'use server';

  const name = String(formData.get('name') ?? '').trim();
  const stage = String(formData.get('stage') ?? 'LEAD') as DealStage;
  const value = Number(formData.get('value') ?? 0);
  const owner = await prisma.user.findFirst({ orderBy: { createdAt: 'asc' } });

  if (!name || !owner) return;

  await prisma.deal.create({
    data: {
      name,
      stage,
      valueCents: Math.round(value * 100),
      ownerId: owner.id
    }
  });

  revalidatePath('/deals');
  revalidatePath('/');
}

export default async function DealsPage() {
  const deals = await prisma.deal.findMany({ orderBy: { updatedAt: 'desc' }, take: 50 });

  return (
    <section>
      <h2>Deals</h2>
      <form action={createDeal} className="inline">
        <input name="name" placeholder="Deal name" required />
        <select name="stage" defaultValue="LEAD">
          {Object.values(DealStage).map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <input name="value" type="number" step="0.01" placeholder="Value (USD)" />
        <button type="submit">Add deal</button>
      </form>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Stage</th>
            <th>Value</th>
            <th>Updated</th>
          </tr>
        </thead>
        <tbody>
          {deals.map((d) => (
            <tr key={d.id}>
              <td>{d.name}</td>
              <td>{d.stage}</td>
              <td>${(d.valueCents / 100).toLocaleString()}</td>
              <td>{new Date(d.updatedAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
