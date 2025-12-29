import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white px-4">
      <motion.h1
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-[150px] font-bold leading-none text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-blue-500"
      >
        404
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="text-2xl md:text-3xl font-semibold text-center mt-4"
      >
        Oops! The page you’re looking for doesn’t exist.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="text-gray-400 mt-3 text-center max-w-md"
      >
        It might have been moved or deleted. Don’t worry — you can always go back to the homepage.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="flex gap-4 mt-8"
      >
        <Link
          to="/"
          className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-500 hover:from-blue-700 hover:to-indigo-600 text-white px-5 py-2.5 rounded-xl font-medium shadow-md transition-all duration-300"
        >
          <Home className="w-5 h-5" />
          Back Home
        </Link>

        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-2 border border-gray-600 hover:bg-gray-800 text-gray-300 px-5 py-2.5 rounded-xl font-medium transition-all duration-300"
        >
          <ArrowLeft className="w-5 h-5" />
          Go Back
        </button>
      </motion.div>
    </div>
  );
}
