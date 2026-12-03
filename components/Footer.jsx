export default function Footer() {
  return (
    <footer className="border-t border-line px-5 py-8 text-sm text-muted">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2">
        <p>&copy; {new Date().getFullYear()} Parcel Studio</p>
        <p>hello@parcel.studio</p>
      </div>
    </footer>
  );
}
