type Props = {
  title: string;
};

export default function Card({ title }: Props) {
    
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
    <div className="border border-gray-300 p-6 rounded-lg bg-gray-100 h-[150px] w-100 flex flex-col items-center justify-center">
      <h3>{title}</h3>
      <h1 className="text-gray-800">Exercicio 01</h1>
    </div>
    </div>
    );
}