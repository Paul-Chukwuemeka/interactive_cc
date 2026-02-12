import React, { useState } from "react";
import Image from "next/image";

const Reply_form = ({ currentUser, replyTo, setData }) => {
  const [text, setText] = useState("");
  return (
    <form
      className="w-full mt-4 flex items-start gap-5 rounded-xl h-fit bg-white p-5"
      onSubmit={(e) => {
        e.preventDefault();
        setData((prev) => {
          const newData = {
            ...prev,
            comments: [
              ...prev.comments,
              {
                id: prev.comments.length + 1,
                content: text,
                createdAt: new Date().toLocaleDateString(),
                score: 0,
                user: currentUser,
                replies: []
              },
            ],
          };
          console.log(newData)
          return newData
        });
      }}
    >
      <Image
        src={currentUser.image.png}
        width={50}
        height={150}
        alt={currentUser.username}
      />
      <textarea
        value={text}
        onInput={(e) => setText(e.currentTarget.value)}
        placeholder="Add a comment...."
        className="w-full font-medium h-fit min-h-30 p-3 rounded-lg outline-none resize-none  border border-gray-200"
      ></textarea>
      <button className="text-lg rounded-lg cursor-pointer w-30 h-10 bg-purple-button text-white">
        Send
      </button>
    </form>
  );
};

export default Reply_form;
