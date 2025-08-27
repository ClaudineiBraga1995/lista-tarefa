"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Plus, Trash, ListCheck, Sigma, LoaderCircle } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { getTasks } from "@/actions/get-tasks-from-db";
import { NewTask } from "@/actions/add-task";
import { deleteTask } from "@/actions/delete-task";
import { updateTaskStatus } from "@/actions/toggle-done";
import { Tasks } from "@/generated/prisma";
import EditTask from "@/components/edit-task";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { FilterComponente, FilterType } from "@/components/filter";
import { deletedCompletedTasks } from "@/actions/clear-completed-tasks";

const Home = () => {
  const [taskList, setTaskList] = useState<Tasks[]>([]);
  const [task, setTask] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [currentFilter, setCurrentFilter] = useState<FilterType>("all");
  const [filteredTasks, setFilteredTasks] = useState<Tasks[]>([])

  const handleGetTasks = async () => {
    try {
      const tasks = await getTasks();
      if (!tasks) return;
      setTaskList(tasks);
    } catch (error) {
      throw error;
    }
  };

  const handleAddTask = async () => {
    setLoading(true);
    try {
      if (task.length === 0 || !task) {
        toast.error("Insira uma atividade");
        setLoading(false);
        return;
      }

      const myNewTask = await NewTask(task);

      if (!myNewTask) return;
      setTask("");

      toast.success("Atividade criada com sucesso!");
      await handleGetTasks();
    } catch (error) {
      throw error;
    }
    setLoading(false);
  };

  const handleDeleteTask = async (id: string) => {
    try {
      if (!id) return;
      const deletedTask = await deleteTask(id);

      if (!deletedTask) return;
      toast.warning("Atividade deletada com sucesso");

      await handleGetTasks();
    } catch (error) {
      throw error;
    }
  };

  const handleToggleTask = async (taskId: string) => {
    const previousTasks = [...taskList];

    try {
      setTaskList((prev) => {
        const updatedTaskList = prev.map((task) => {
          if (task.id === taskId) {
            return {
              ...task,
              done: !task.done,
            };
          } else {
            return task;
          }
        });
        return updatedTaskList;
      });

      await updateTaskStatus(taskId);
    } catch (error) {
      setTaskList(previousTasks);
      throw error;
    }
  };

  const clearCompletedTasks = async(idTasks)=>{
    const deletedTasks = await deletedCompletedTasks()
    if(!deletedTasks)return

    setTaskList(deletedTasks)

  }
  useEffect(() => {
    handleGetTasks();
  }, []);

useEffect(()=>{
switch(currentFilter){
  case "all":
    setFilteredTasks(taskList)
    break
  case "pending":
    const pendingTasks = taskList.filter(t => !t.done)
    setFilteredTasks(pendingTasks)
    break
  case "completed":
    const completedTasks =taskList.filter(t => t.done)
    setFilteredTasks(completedTasks)
}

},[currentFilter,taskList])

  return (
    <main className="w-full h-screen bg-gray-100 flex justify-center items-center">
      <Card className="w-lg">
        <CardHeader className="flex ">
          <Input
            placeholder="Adicionar tarefa"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <Button
            variant="default"
            className="cursor-pointer"
            onClick={handleAddTask}
          >
            {loading ? <LoaderCircle className="animate-spin" /> : <Plus />}
            Cadastrar
          </Button>
        </CardHeader>

        <CardContent>
          <Separator className="mb-4" />
          <FilterComponente
            currentFilter={currentFilter}
            setCurrentFilter={setCurrentFilter}
          />
          <div className="mt-4 border-b-1">
            {taskList.length === 0 && (
              <p className="text-ts border-t-1 py-4">
                Você não possui atividades.
              </p>
            )}
            {filteredTasks.map((taskMap) => (
              <div
                className=" h-14 flex justify-between items-center border-b-1 border-t-1"
                key={taskMap.id}
              >
                <div
                  className={`${
                    taskMap.done
                      ? "w-1 h-full bg-green-300"
                      : "w-1 h-full bg-red-400"
                  }`}
                ></div>
                <p
                  className=" flex-1 px-2 text-sm cursor-pointer hover:text-gray-700"
                  onClick={() => handleToggleTask(taskMap.id)}
                >
                  {taskMap.task}
                </p>
                <div className="flex gap-2 items-center">
                  <EditTask taskMap={taskMap} handleGetTasks={handleGetTasks} />
                  <Trash
                    size={16}
                    className="cursor-pointer"
                    onClick={() => handleDeleteTask(taskMap.id)}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between mt-2">
            <div className="flex gap-2 items-center">
              <ListCheck size={18} />
              <p className="text-xs">Tarefas concluidas ({taskList.filter(t => t.done).length}/{taskList.length})</p>
            </div>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  className="text-xs h-7 cursor-pointer"
                  variant="outline"
                >
                  <Trash />
                  Limpar tarefas concluídas
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>
                    Tem certeza que deseja excluir {taskList.filter(t => t.done).length} itens?
                  </AlertDialogTitle>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogAction className="cursor-pointer" onClick={clearCompletedTasks}>Sim</AlertDialogAction>
                  <AlertDialogCancel className="cursor-pointer">Cancel</AlertDialogCancel>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
          <div className="h-2 w-full bg-gray-100 mt-4 rounded-md">
            <div
              className="h-full w-[50%] bg-blue-500 rounded-md"
              style={{ width: `${((taskList.filter(t => t.done).length) / taskList.length)*100}%` }}
            ></div>
          </div>
          <div className="flex justify-end items-center mt-2 gap-2">
            <Sigma size={18} />
            <p className="text-xs">{taskList.length} tarefas no total</p>
          </div>
        </CardContent>
      </Card>
    </main>
  );
};

export default Home;

//https://www.youtube.com/watch?v=oEVZk16__mU 1:46:00  -- 2:33:00 2:50:00 3:24
