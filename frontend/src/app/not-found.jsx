import Link from "next/link";

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white px-4">

            <h1 className="text-9xl font-extrabold text-sky-500">404</h1>

            <h2 className="mt-4 text-3xl font-semibold">
                Page Not Found
            </h2>

            <p className="mt-2 text-slate-400 text-center max-w-md">
                Sorry, the page you are looking for does not exist or has been moved.
            </p>

            <Link
                href="/"
                className="mt-6 inline-block rounded-lg bg-sky-500 px-6 py-3 text-white font-medium hover:bg-sky-600 transition"
            >
                Go Back Home
            </Link>

        </div>
    );
}
