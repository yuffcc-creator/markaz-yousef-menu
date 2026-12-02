import { redirect } from 'next/navigation';

export default function TeacherShortcutPage() {
  redirect('/?tab=notes');
}
