import { TaskStatus } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

async function createTask(formData: FormData) {
  'use server';

  const title = String(formData.get('title') ?? '').trim();
  const status = String(formData.get('status') ?? 'TODO') as TaskStatus;
  const owner = await prisma.user.findFirst({ orderBy: { createdAt: 'asc' } });

  if (!title || !owner) return;

  await prisma.task.create({
    data: {
      title,
      status,
      ownerId: owner.id
    }
  });

  revalidatePath('/tasks');
  revalidatePath('/');
}

export default async function TasksPage() {
  const tasks = await prisma.task.findMany({ orderBy: { createdAt: 'desc' }, take: 50 });

  return (
    <section>
      <h2>Tasks</h2>
      <form action={createTask} className="inline">
        <input name="title" placeholder="Task title" required />
        <select name="status" defaultValue="TODO">
          {Object.values(TaskStatus).map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <div />
        <button type="submit">Add task</button>
      </form>
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Created</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((t) => (
            <tr key={t.id}>
              <td>{t.title}</td>
              <td>{t.status}</td>
              <td>{new Date(t.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
