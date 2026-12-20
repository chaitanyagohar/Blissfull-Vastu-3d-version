import Link from 'next/link';
export default function NotFound() {
  return (
    <div className="wrap space center">
      <h1>Page not found</h1>
      <Link href="/" className="button">
        Back to home
      </Link>
    </div>
  );
}
