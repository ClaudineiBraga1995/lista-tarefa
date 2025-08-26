'use server'
import {prisma} from "@/utils/db.task"

export const deleteTask= async(idTask: string) =>{
    try{
        if(!idTask) return

        const deletedTask = await prisma.tasks.delete({
            where: {
                id: idTask
            }
        })

        if (!deletedTask) return

        return deletedTask
    } catch (error){
        throw error
    }
}