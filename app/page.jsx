"use client";
import React, { useEffect, useState } from "react";
import Reply_form from "@/components/reply_form";
import Comment from "@/components/comment";

const Home = () => {
  const [data, setData] = useState(null);
  useEffect(() => {
    async function getData() {
      const res = await fetch("/data.json");
      const d = await res.json();
      console.log(d);
      setData(d);
    }

    getData();
  }, []);

  return (
    <div className="p-4 w-full h-fit max-w-180">
      {data && (
        <>
          <div className="flex flex-col p-5 overflow-y-scroll gap-4">
            {data.comments.map((c, i) => {
              return <Comment comment={c} setData={setData} currentUser={data.currentUser} key={i}/>;
            })}
          </div>
          <Reply_form currentUser={data.currentUser} setData={setData} replyTo={""} />
        </>
      )}
    </div>
  );
};

export default Home;
