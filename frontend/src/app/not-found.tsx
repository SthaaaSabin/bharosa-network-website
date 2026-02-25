import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="text-center">
                <h2 className="text-4xl font-bold mb-4">404</h2>
                <h3 className="text-2xl font-semibold mb-4">Page Not Found</h3>
                <p className="text-gray-600 mb-6">
                    Could not find the requested resource.
                </p>
                <Link
                    href="/"
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors inline-block"
                >
                    Return Home
                </Link>
            </div>
        </div>
    );
}
