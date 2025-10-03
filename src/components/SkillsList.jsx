export default function SkillsList() {
  const skills = ['JavaScript', 'React', 'Next.js'];
  return (
    <div className="max-w-sm mx-auto mt-8 p-4 bg-pink-100 rounded-lg text-center">
      <h3 className="text-xl font-semibold text-pink-400 mb-2">My Skills</h3>
      <ul className="space-y-2">
        {skills.map(skill => (
          <li
            key={skill}
            className="bg-pink-50 py-2 rounded-lg text-gray-700 font-medium"
          >
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}
