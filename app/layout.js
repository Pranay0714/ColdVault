import './style.css';

export const metadata = {title:'ColdVault · Operations', description:'Manage cold storage chambers, customers, and bookings.'};

export default function Layout({children}) {
  return <html lang="en"><body>{children}</body></html>;
}
