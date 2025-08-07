import React, { useEffect, useState } from "react";
import { fetchComments } from "../utils/fetchData";

const Comments = ({ postId }) => {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    console.log("setting...");
    let ignore = false;
    async function startFetching() {
      console.log("fetching", ignore);
      const json = await fetchComments(postId);
      if (!ignore) {
        console.log("igonre", !ignore);
        setComments(json);
      }
    }
    startFetching();
    return () => {
      ignore = true;
    };
  }, [postId]);

  return (
    <div>
      <ul>
        {comments.map((comment) => (
          <li key={comment.id}>{comment.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default Comments;
