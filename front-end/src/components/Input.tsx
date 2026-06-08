const Input = (props: React.InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <input
      {...props}
      className="w-[350px] rounded bg-white px-2 py-2.5 text-xs text-[#32343E] outline-none"
    />
  );
};

export default Input;
