export default function Footer() {
  return (
    <footer className="mt-16 border-t border-zinc-200 dark:border-zinc-800">
      <div className="container py-8 text-sm text-zinc-500">
        <p>
          © {new Date().getFullYear()} Liam Looks — an editorial curation project. Not affiliated with, endorsed by, or sponsored by Oasis, Liam Gallagher, or Noel Gallagher.
        </p>
      </div>
    </footer>
  );
}
