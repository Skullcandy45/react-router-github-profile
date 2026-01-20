export default function Contact() {
  return (
    <div className="relative flex justify-center min-h-[700px] bg-white items-center">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left info */}
          <div className="p-6 bg-gray-100 rounded-lg">
            <h1 className="text-3xl font-extrabold text-gray-800">
              Get in touch
            </h1>
            <p className="text-lg text-gray-600 mt-2">
              Fill in the form to start a conversation
            </p>

            {/* Address */}
            <div className="flex items-center mt-6 text-gray-600">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <path d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="ml-4 font-semibold">
                Acme Inc, Street, State
              </span>
            </div>

            {/* Phone */}
            <div className="flex items-center mt-4 text-gray-600">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <path d="M3 5a2 2 0 012-2h3l2 5-3 2a11 11 0 005 5l2-3 5 2v3a2 2 0 01-2 2C9 21 3 15 3 6z" />
              </svg>
              <span className="ml-4 font-semibold">+44 1234567890</span>
            </div>

            {/* Email */}
            <div className="flex items-center mt-4 text-gray-600">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <path d="M3 8l9 6 9-6" />
                <path d="M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="ml-4 font-semibold">info@acme.org</span>
            </div>
          </div>

          {/* Form */}
          <form className="p-6 flex flex-col justify-center gap-3">
            <input
              type="text"
              placeholder="Full Name"
              className="py-3 px-3 rounded-lg border border-gray-400 focus:border-orange-500 outline-none"
            />

            <input
              type="email"
              placeholder="Email"
              className="py-3 px-3 rounded-lg border border-gray-400 focus:border-orange-500 outline-none"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="py-3 px-3 rounded-lg border border-gray-400 focus:border-orange-500 outline-none"
            />

            <button
              type="button"
              className="bg-orange-700 text-white font-bold py-3 rounded-lg hover:bg-orange-600 transition"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
