export default function NotFound404() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-6 py-12">
      <div className="max-w-3xl w-full rounded-2xl  p-10 text-center bg-white">
        <div className="mx-auto w-32 h-32 rounded-xl  flex items-center justify-center mb-6">
                <h1 className="text-9xl font-extrabold text-teal-500">404</h1>

        </div>

        <p className="mt-2 text-2xl font-semibold text-gray-700">
          Page not found
        </p>
        <p className="mt-4 text-gray-600 max-w-md mx-auto">
          The page you're looking for doesn't exist or may have been moved.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => (window.location.href = "/")}
            className="px-5 py-3 rounded-md bg-teal-600 text-white font-medium shadow hover:bg-teal-700"
          >
            Go to Home
          </button>
        </div>
      </div>
    </div>
  );
}
