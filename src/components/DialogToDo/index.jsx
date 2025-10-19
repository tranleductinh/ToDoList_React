import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useEffect, useState } from "react";

export function DialogToDo({open, onOpenChange, title, inputValue, onSubmit, idEdit}) {
  const [value, setValue] = useState(inputValue);
  useEffect(() => {
    if(open){
      setValue("");
    }
  },[open])
  
  useEffect(() => {
    if(inputValue){
      setValue(inputValue);
    }
  },[inputValue])
  console.log("value", value);
  return (

    <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="xl:max-w-[512px] shadow-[6px_6px_0px_#000] p-6 bg-[#fccee8] border-black border-4 rounded-10px">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">{title}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <input value={value} onChange={(e) => setValue(e.target.value)} className="text-[14px] leading-[1.42857] outline-none shadow-xs py-1 px-3 border-[3px] border-solid border-[#000] rounded-[8px] focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] min-h-[36px]" id="name-1" name="name" placeholder="Enter task title" />
            </div>
          </div>
          <DialogFooter>
            <button onClick={() => onSubmit(idEdit, value)} className="cursor-pointer shadow-[4px_4px_0px_#000] text-black font-bold text-[14px] leading-[1.42857] px-4 bg-green-300 border-black border-4 rounded-[8px] h-[36px] hover:translate-y-1 hover:shadow-[2px_2px_0px_#000] hover:translate-x-1 transition-all duration-200" type="submit">Save Task</button>
          </DialogFooter>
        </DialogContent>
    </Dialog>
  )
}

export default DialogToDo
