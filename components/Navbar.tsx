export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold">
          Rajora AI
        </h1>

        <ul className="flex gap-6">
          <li className="cursor-pointer hover:text-gray-200">Home</li>
          <li className="cursor-pointer hover:text-gray-200">Community</li>
          <li className="cursor-pointer hover:text-gray-200">Projects</li>
          <li className="cursor-pointer hover:text-gray-200">Profile</li>
        </ul>
      </div>
    </nav>
  );
}