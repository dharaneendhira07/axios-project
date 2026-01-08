import axios from "axios";
import React, { useEffect, useState } from "react";

const POSTS_API = "https://jsonplaceholder.typicode.com/posts?userId=1";

function Posts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get(POSTS_API).then((res) => {
      setPosts(res.data);
    });
  }, []);

  const handleDelete = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
  };

  const handleEdit = (id) => {
    alert("Edit post ID: " + id);
  };

  return (
    <div>
      <h2>User 1 - Posts</h2>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>User</th>
            <th>Title</th>
            <th>Body</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {posts.map((post) => (
            <tr key={post.id}>
              <td>User {post.userId}</td>
              <td>{post.title}</td>
              <td>{post.body}</td>
              <td>
                <button
                  className="btn btn-sm btn-warning me-2"
                  onClick={() => handleEdit(post.id)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(post.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Posts;
