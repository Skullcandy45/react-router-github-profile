import { useParams } from "react-router-dom";

function User() {
  const { userid } = useParams();

  return (
    <div className="text-center mt-10">
      <h1 className="text-3xl font-bold">User Page</h1>
      <p className="mt-2 text-gray-600">Currently viewing user:</p>
      <span className="inline-block mt-2 px-4 py-1 bg-orange-600 text-white rounded-full">
        {userid}
      </span>
    </div>
  );
}

export default User;
