
export default function UserCard({ user }) {
  return (
    <div className="max-w-sm w-full bg-white shadow-lg rounded-lg p-5 border border-gray-200 hover:shadow-xl transition-shadow">

      <div className="flex items-center mb-4">
        <div className="h-12 w-12  bg-blue-500 text-white flex items-center justify-center rounded-full text-lg font-bold">
          {user.name.charAt(0)}
        </div>
        <div className="ml-4">
          <h2 className="text-xl font-semibold text-gray-800">{user.name}</h2>
          <p className="text-gray-500">@{user.username}</p>
        </div>
      </div>

      <div className="space-y-2 text-gray-700">
        <p>
          <span className="font-medium">Email:</span> {user.email}
        </p>
        <p>
          <span className="font-medium">City:</span> {user.address.city}
        </p>
        <p>
          <span className="font-medium">Company:</span> {user.company.name}
        </p>
      </div>

      <div className="mt-4">
        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
          View Profile
        </button>
      </div>
    </div>

  )
}
