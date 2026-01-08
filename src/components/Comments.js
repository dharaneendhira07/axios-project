import axios from "axios";
import React, { useEffect, useState } from "react";

const COMMENTS_API =
  "https://jsonplaceholder.typicode.com/comments?postId=1";

function Comments() {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    axios.get(COMMENTS_API).then((res) => {
      setComments(res.data);
    });
  }, []);

  const handleDelete = (id) => {
    setComments(comments.filter((comment) => comment.id !== id));
  };

  const handleEdit = (id) => {
    alert("Edit comment ID: " + id);
  };

  return (
    <div>
      <h2>Post 1 - Comments</h2>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>User</th>
            <th>Comment</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {comments.map((comment) => (
            <tr key={comment.id}>
              <td>User {comment.postId}</td>
              <td>{comment.body}</td>
              <td>{comment.email}</td>
              <td>
                <button
                  className="btn btn-sm btn-warning me-2"
                  onClick={() => handleEdit(comment.id)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(comment.id)}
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

export default Comments;

