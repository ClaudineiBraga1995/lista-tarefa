import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Plus,
  List,
  Check,
  ArrowDownRight,
  SquarePen,
  Trash,
  ListCheck,
} from "lucide-react";

const Home = () => {
  return (
    <main className="w-full h-screen bg-gray-100 flex justify-center items-center">
      <Card className="w-lg">
        <CardHeader className="flex ">
          <Input />
          <Button variant="outline" className="cursor-pointer">
            <Plus /> Cadastrar
          </Button>
        </CardHeader>

        <CardContent>
          <Separator className="mb-4" />
          <div className="flex gap-2">
            <Badge className="cursor-pointer " variant="default">
              <List />
              todas
            </Badge>
            <Badge className="cursor-pointer" variant="outline">
              <ArrowDownRight />
              Não finalizadas
            </Badge>
            <Badge className="cursor-pointer" variant="outline">
              <Check />
              Concluidas
            </Badge>
          </div>
          <div className="mt-4 border-b-1">
            <div className=" h-14 flex justify-between items-center border-b-1 border-t-1">
              <div className="w-1 h-full bg-green-300"></div>
              <p className=" flex-1 px-2 text-sm">estudar react</p>
              <div className="flex gap-2 items-center">
                <SquarePen size={16} className="cursor-pointer" />
                <Trash size={16} className="cursor-pointer" />
              </div>
            </div>
          </div>

          <div>
            <div className="flex gap-2 items-center">
              <ListCheck size={18} />
              <p>Tarefas concluidas (3/3)</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </main>
  );
};

export default Home;

//https://www.youtube.com/watch?v=oEVZk16__mU 1:15:42
