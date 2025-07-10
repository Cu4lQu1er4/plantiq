export default function Button({ children, ...props }) {
  return (
    <button
      className="bg-teal-600 hover:bg-teal-500 text-white font-bold py-2 px-4 rounded flex items-center gap-2 transition"
      {...props}
    >
      {children}
    </button>
  );
}
