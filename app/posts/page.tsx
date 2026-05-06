import Link from "next/link";

export interface PostProps {
  id: number;
  title: string;
  body: String;
  userid: string;
}

interface ResponseProps {
  posts: PostProps[];
}

export default async function PostsPage() {
  const response = await fetch("https://dummyjson.com/posts");
  const data: ResponseProps = await response.json();

  async function handleFetchPosts() {
    "use server";
    const response = await fetch("https://dummyjson.com/posts");
    const data: ResponseProps = await response.json();
    console.log(data);
  }

  async function handleSearchUsers(formData:FormData){
    'use server'
  const userId = formData.get('userId')

  const response = await fetch(`https://dummyjson.com/posts/${userId}`);
  const data: ResponseProps = await response.json()
  console.log(data)
  }

  console.log(data);
  return (
    <div>
      <h1>todos os posts</h1>
      <button className="cursor" onClick={handleFetchPosts}>
        {" "}
        teste funcao "user Server"{" "}
      </button>

      <form className="flex gap-2 mt-4"
      action={handleSearchUsers}>
        <input
          type="text"
          placeholder="Id do usuario"
          className="boder border-gray-200 p-2"
          name="userId"
        />
        <button className="bg-blue-500 text-white p-2" type="submit">
          Buscar usuario
        </button>
      </form>

      <div className="flex flex-col gap-4">
        {data.posts.map((post) => (
          <div key={post.id} className="bg-gray-200 p-4">
            <h2 className="font-bold">{post.title}</h2>
            <p> {post.body}</p>
            <Link className="text-blue-500" href={`/posts/${post.id}`}>
            acessar post
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
