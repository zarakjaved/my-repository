import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

async function createContact(formData: FormData) {
  'use server';

  const firstName = String(formData.get('firstName') ?? '').trim();
  const lastName = String(formData.get('lastName') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim() || null;

  if (!firstName || !lastName) return;

  await prisma.contact.create({ data: { firstName, lastName, email } });
  revalidatePath('/contacts');
}

export default async function ContactsPage() {
  const contacts = await prisma.contact.findMany({ orderBy: { createdAt: 'desc' }, take: 50 });

  return (
    <section>
      <h2>Contacts</h2>
      <form action={createContact} className="inline">
        <input name="firstName" placeholder="First name" required />
        <input name="lastName" placeholder="Last name" required />
        <input name="email" placeholder="Email" />
        <button type="submit">Add contact</button>
      </form>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Created</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((c) => (
            <tr key={c.id}>
              <td>{c.firstName} {c.lastName}</td>
              <td>{c.email ?? '-'}</td>
              <td>{new Date(c.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
