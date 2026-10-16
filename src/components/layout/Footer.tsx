export const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="mt-8 text-center text-xs leading-6 text-slate-400">
      &copy; {currentYear} rkd-bat. All rights reserved.
    </footer>
  );
};
