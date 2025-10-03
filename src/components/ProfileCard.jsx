export default function ProfileCard() {
  return (
    <div className="max-w-sm mx-auto mt-8 p-6 bg-pink-50 rounded-xl shadow-lg border border-pink-200 text-center">
      <img
        src="https://picsum.photos/200"
        alt="Profile"
        className="w-24 h-24 mx-auto rounded-full object-cover mb-4"
      />
      <h2 className="text-2xl font-semibold text-pink-500">Delmar Sosmena</h2>
      <p className="text-gray-700 mt-1">Age: 19</p>
      <p className="text-gray-600 mt-2">I love coding cool stuff and exploring new tech trends!</p>
    </div>
  );
}
