import ToDoList from "../src/components/ToDoList";
export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className ="text-4xl font-bold text-center;" >Todo App</h1>
      
        <ToDoList /> 
      </div>

      
             
    
  );
}
