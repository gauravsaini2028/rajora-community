"use client";

import { useEffect, useState } from "react"
import Navbar from "@/components/Navbar";


interface Comment {
  id: string;
  content: string;
  user: {
    name: string;
  };
}

interface Post {
  id: string;
  title: string;
  content: string;
  authorId: string;
  createdAt: string;

  author: {
    id: string;
    name: string;
    email: string;
  };

  likes: {
    id: string;
  }[];

  comments: Comment[];
}

export default function CommunityPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);

  const [userId, setUserId] = useState("");
  const [userName, setUserName] = useState("");
  const [search, setSearch] = useState("");

  // Edit Post
  const [editingId, setEditingId] = useState("");
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  // Comment
  const [comment, setComment] = useState("");
  const [selectedPost, setSelectedPost] = useState("");

  // Edit Comment
  const [editingCommentId, setEditingCommentId] = useState("");
  const [editComment, setEditComment] = useState("");
  // Search
  

  useEffect(() => {
    const id = localStorage.getItem("userId");
    const name = localStorage.getItem("userName");
    

    if (id) {
      setUserId(id);
    }

    if (name) {
      setUserName(name);
    }

    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch("/api/post");
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error(error);
    }
  };
   const filteredPosts = posts.filter((post) =>
  post.title.toLowerCase().includes(search.toLowerCase()) ||
  post.content.toLowerCase().includes(search.toLowerCase())
  );
  const handlePost = async () => {
    const userId = localStorage.getItem("userId");

    if (!userId) {
      alert("Please login first");
      return;
    }

    if (!title || !content) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/post", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          content,
          authorId: userId,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        setTitle("");
        setContent("");
        fetchPosts();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }

    setLoading(false);
  };

  const handleLike = async (postId: string) => {
    const userId = localStorage.getItem("userId");

    if (!userId) {
      alert("Please login first");
      return;
    }

    try {
      const response = await fetch("/api/like", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId,
          postId,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        fetchPosts();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  const handleComment = async (postId: string) => {
    const userId = localStorage.getItem("userId");

    if (!userId) {
      alert("Please login first");
      return;
    }

    if (!comment.trim()) {
      alert("Please enter a comment");
      return;
    }

    try {
      const response = await fetch("/api/comment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: comment,
          userId,
          postId,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setComment("");
        fetchPosts();
        alert(data.message);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    const confirmDelete = confirm(
      "Are you sure you want to delete this comment?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`/api/comment/${commentId}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (response.ok) {
        fetchPosts();
        alert(data.message);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  const handleEdit = (post: Post) => {
    setEditingId(post.id);
    setEditTitle(post.title);
    setEditContent(post.content);
    setIsEditing(true);
  };

  const handleUpdate = async () => {
    try {
      const response = await fetch(`/api/post/${editingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: editTitle,
          content: editContent,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        setIsEditing(false);
        setEditingId("");
        setEditTitle("");
        setEditContent("");
        fetchPosts();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  const handleUpdateComment = async () => {
    try {
      const response = await fetch(`/api/comment/${editingCommentId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: editComment,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        setEditingCommentId("");
        setEditComment("");
        fetchPosts();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  const handleDelete = async (id: string) => {
    const confirmDelete = confirm(
      "Are you sure you want to delete this post?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`/api/post/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        fetchPosts();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 py-12 text-center text-white">
          <h1 className="text-4xl font-bold">👋 Welcome {userName || "User"}</h1>
          <p className="mt-3 text-lg">Connect • Share • Learn</p>
        </div>

        <div className="mx-auto mt-8 grid max-w-7xl grid-cols-12 gap-6 px-6">
          {/* Left Sidebar */}
          <div className="col-span-3 rounded-xl bg-white p-5 shadow-md">
            <h2 className="mb-4 text-xl font-bold">Menu</h2>
            <ul className="space-y-4">
              <li>🏠 Home</li>
              <li>👤 Profile</li>
              <li>💾 Saved Posts</li>
              <li>👥 Friends</li>
            </ul>
          </div>

          {/* Center */}
          <div className="col-span-6">
            <div className="rounded-xl bg-white p-6 shadow-md">
              <h2 className="mb-4 text-xl font-bold">Create Post</h2>

              <input
                type="text"
                placeholder="Post Title"
                className="mb-3 w-full rounded-lg border p-3"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <textarea
                placeholder="What's on your mind?"
                className="h-32 w-full rounded-lg border p-3"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />

              <button
                onClick={handlePost}
                disabled={loading}
                className="mt-4 rounded-lg bg-blue-600 px-6 py-2 text-white hover:bg-blue-700"
              >
                {loading ? "Posting..." : "Post"}
              </button>
            </div>

            {/* Edit Post */}
            {isEditing && (
              <div className="mt-6 rounded-xl bg-yellow-50 p-6 shadow-md">
                <h2 className="mb-4 text-xl font-bold">✏️ Edit Post</h2>

                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="mb-3 w-full rounded-lg border p-3"
                />

                <textarea
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  className="h-32 w-full rounded-lg border p-3"
                />

                <div className="mt-4 flex gap-4">
                  <button
                    onClick={handleUpdate}
                    className="rounded-lg bg-green-600 px-6 py-2 text-white hover:bg-green-700"
                  >
                    Update
                  </button>

                  <button
                    onClick={() => setIsEditing(false)}
                    className="rounded-lg bg-gray-500 px-6 py-2 text-white hover:bg-gray-600"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Recent Posts */}
            <div className="mt-8 mb-6">
            <input
             type="text"
             placeholder="🔍 Search posts..."
             value={search}
             onChange={(e) => setSearch(e.target.value)}
             className="w-full rounded-xl border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
            />
             </div>
             
            <div className="mt-6">
              <h2 className="mb-4 text-2xl font-bold">Recent Posts</h2>

              {filteredPosts.length === 0 ? (
                <div className="rounded-xl bg-white p-8 text-center shadow-md">
                  <h2 className="text-xl font-bold">No Posts Yet 😔</h2>
                  <p className="mt-2 text-gray-500">
                    Be the first person to create a post.
                  </p>
                </div>
              ) : (
                filteredPosts.map((post) => (
                  <div
                    key={post.id}
                    className="mb-6 rounded-xl bg-white p-6 shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
                          {post.author.name.charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <h3 className="text-lg font-bold">
                            {post.author.name}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {new Date(post.createdAt).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>

                    <h2 className="mt-5 text-2xl font-bold">{post.title}</h2>
                    <p className="mt-3 text-gray-700">{post.content}</p>

                    {post.comments.map((c) => (
                      <div key={c.id} className="mt-3 rounded-lg bg-gray-100 p-3">
                        <b>{c.user.name}</b>

                        {editingCommentId === c.id ? (
                          <>
                            <input
                              type="text"
                              value={editComment}
                              onChange={(e) => setEditComment(e.target.value)}
                              className="mt-2 w-full rounded-lg border p-2"
                            />

                            <button
                              onClick={handleUpdateComment}
                              className="mt-2 rounded bg-green-600 px-3 py-1 text-white"
                            >
                              Save
                            </button>
                          </>
                        ) : (
                          <>
                            <p className="mt-2">{c.content}</p>

                            <button
                              onClick={() => {
                                setEditingCommentId(c.id);
                                setEditComment(c.content);
                              }}
                              className="mr-3 mt-2 text-sm text-blue-600 hover:underline"
                            >
                              ✏️ Edit
                            </button>

                            <button
                             onClick={() => handleDeleteComment(c.id)}
                             className="mt-2 rounded-md bg-red-100 px-3 py-1 text-sm font-medium text-red-700 hover:bg-red-200"
                            >
                            </button>
                          </>
                        )}
                      </div>
                    ))}

                    <div className="mt-5 flex gap-8">
                      <button
                        onClick={() => handleLike(post.id)}
                        className="hover:text-red-500"
                      >
                        ❤️ Like ({post.likes.length})
                      </button>

                      <button
                        onClick={() => setSelectedPost(post.id)}
                        className="hover:text-blue-600"
                      >
                        💬 Comment
                      </button>

                      {post.authorId === userId && (
                        <>
                          <button
                            onClick={() => handleEdit(post)}
                            className="text-blue-600 hover:underline"
                          >
                            ✏️ Edit
                          </button>

                          <button
                            onClick={() => { if (confirm("Are you sure you want to delete this post?")) {
                            handleDelete(post.id);
                            }
                            }}
                            className="text-red-600 hover:underline"
                             >
                            🗑 Delete
                          </button>
                        </>
                      )}
                    </div>

                    {selectedPost === post.id && (
                      <div className="mt-4">
                        <input
                          type="text"
                          placeholder="Write a comment..."
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                          className="w-full rounded-lg border p-2"
                        />

                        <button
                          onClick={() => handleComment(post.id)}
                          className="mt-2 rounded-lg bg-blue-600 px-4 py-2 text-white"
                        >
                          Add Comment
                        </button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="col-span-3">
            <div className="rounded-xl bg-white p-5 shadow-md">
              <h2 className="mb-4 text-xl font-bold">🔥 Trending</h2>

              <ul className="space-y-4">
                <li className="cursor-pointer rounded-lg p-2 hover:bg-gray-100">
                  🤖 AI
                </li>
                <li className="cursor-pointer rounded-lg p-2 hover:bg-gray-100">
                  🧠 Machine Learning
                </li>
                <li className="cursor-pointer rounded-lg p-2 hover:bg-gray-100">
                  🐍 Python
                </li>
                <li className="cursor-pointer rounded-lg p-2 hover:bg-gray-100">
                  🌐 Web Development
                </li>
                <li className="cursor-pointer rounded-lg p-2 hover:bg-gray-100">
                  💼 Career
                </li>
                <li className="cursor-pointer rounded-lg p-2 hover:bg-gray-100">
                  🚀 Hackathon
                </li>
              </ul>
            </div>

            <div className="mt-6 rounded-xl bg-white p-5 shadow-md">
              <h2 className="mb-3 text-xl font-bold">Community Stats</h2>
              <p className="mb-2">👥 Members : 120+</p>
              <p className="mb-2">📝 Posts : {posts.length}</p>
              <p>💬 Discussions : Active</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
