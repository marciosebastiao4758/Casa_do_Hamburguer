import Input from "./components/Input";

const App = () => {
  return (
    <div className="flex gap-2 bg-black p-6">
      <Input placeholder="E-mail" type="email" />
      <Input placeholder="Password" type="password" />
    </div>
  );
};

export default App;
