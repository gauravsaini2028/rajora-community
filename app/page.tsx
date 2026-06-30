export default function Home() {
  const posts = [
    {
      id: 1,
      title: "Welcome to Rajora AI",
      content: "Welcome to the Rajora AI Community Platform.",
    },
    {
      id: 2,
      title: "AI Projects",
      content: "Explore AI, ML and Full Stack development projects.",
    },
    {
      id: 3,
      title: "Internship Updates",
      content: "Stay updated with internships and community events.",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold text-center mb-8">
        Rajora Community Platform
      </h1>

      <div className="max-w-3xl mx-auto space-y-6">
        {posts.map((post) => (
          <div key={post.id} className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold">{post.title}</h2>
            <p className="mt-2 text-gray-600">{post.content}</p>
          </div>
        ))}
      </div>
    </main>
  );
}