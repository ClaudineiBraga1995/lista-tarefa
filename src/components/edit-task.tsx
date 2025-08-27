import { SquarePen } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Tasks } from "@/generated/prisma";
import { useState } from "react";
import { toast } from "sonner";
import { editTask } from "@/actions/edit-task";

type TaskProps = {
  taskMap: Tasks;
  handleGetTasks: () => void;
};

const EditTask = ({ taskMap, handleGetTasks }: TaskProps) => {
  const [editedTask, setEditedTask] = useState(taskMap.task);

  const handleEditedTask = async () => {
    try {
      if (editedTask !== taskMap.task) {
        toast.success("Você pode mandar as informação ao BD");
      } else {
        toast.error("As informação não foram alteradas");
        return;
      }
      await editTask({ idTask: taskMap.id, newTask: editedTask });
      handleGetTasks();
    } catch (error) {
      throw error;
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <SquarePen size={16} className="cursor-pointer" />
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Editar tarefa</DialogTitle>
        </DialogHeader>
        <div className="flex gap-2">
          <Input
            placeholder="Editar tarefa"
            value={editedTask}
            onChange={(e) => setEditedTask(e.target.value)}
          />
          <DialogClose asChild>
            <Button className="cursor-pointer" onClick={handleEditedTask}>
              Editar
            </Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EditTask;
