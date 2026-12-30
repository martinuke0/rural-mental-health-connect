import './globals.css';

export const metadata = {
  title: 'Rural Mental Health Connect | Telehealth Access',
  description: 'Connect with licensed therapists for telehealth in rural areas with severe provider shortages.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
