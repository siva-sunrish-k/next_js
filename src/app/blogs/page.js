import React from "react";


const Blog =()=>{
  getblogs()


    const getblogs = async () => {
    const res = await fetch("https://api.sampleapis.com/recipes/recipes");
    const data = await res.json();
    return data;
  };

  // const data = await getblogs();

console.log(data.recipes);

  return (
    <>
      <p className="">Blog Pages</p>
      {data.recipes.map((items) => {
        return (
          <p className="" key={items.id}>
            {items.name}
          </p>
        );
      })}
    </>
  );
};

export default Blog;
