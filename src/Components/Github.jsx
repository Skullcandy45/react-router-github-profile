import { useLoaderData } from "react-router-dom";

export default function Github() {
  const data = useLoaderData();

  return (
    <div className="text-center m-4 bg-gray-600 text-white p-6 rounded-xl">
      <img
        src={data.avatar_url}
        alt={`${data.login} avatar`}
        width={200}
        className="mx-auto rounded-full mb-4"
      />
      <h2 className="text-2xl font-bold">{data.name}</h2>
      <p className="text-lg mt-2">
        Followers: <span className="font-semibold">{data.followers}</span>
      </p>
    </div>
  );
}

export const githubInfoLoader = async () => {
  const response = await fetch("https://api.github.com/users/Skullcandy45");

  if (!response.ok) {
    throw new Response("Failed to load GitHub data", { status: 500 });
  }

  return response.json();
};
