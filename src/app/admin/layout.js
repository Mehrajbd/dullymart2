export const metadata = {
  title: 'DullyMart Admin | Powerful Management Panel',
  description: 'Internal administrative dashboard for DullyMart operations.',
}

export default function AdminLayout({ children }) {
  return (
    <div className="admin-root">
      {children}
    </div>
  );
}
