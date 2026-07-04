export default function Navbar() {
  return (
    <nav className="sticky top-0 flex items-center justify-between bg-blue-600 px-8 py-4 text-white shadow-lg">
      <h1 className="text-2xl font-bold">RAJORA</h1>

      <div className="flex gap-6">
        <a href="/community">Home</a>
        <a href="/create-post">Create Post</a>
        <a href="/profile">Profile</a>
        <a href="/login">Logout</a>
      </div>
    </nav>
  );
}