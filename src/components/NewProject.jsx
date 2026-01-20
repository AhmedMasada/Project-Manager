import { useRef } from "react"
import Input from "./Input"

const NewProject = ({onAdd, onCancel}) => {
    const title = useRef()
    const description = useRef()
    const dueDate = useRef()

    const handleSave = () => {
        const enteredTitle = title.current.value;
        const enteredDescription = description.current.value;
        const enteredDueDate = dueDate.current.value;

        if(enteredDescription.trim() === '' || enteredDueDate.trim() === '' || enteredTitle.trim() === '') {
            alert("Plese enter all the fields");
        } else {
            onAdd({
            title: enteredTitle,
            description: enteredDescription,
            dueDate: enteredDueDate
        })
        }
        
        
    }

  return (
     <div className="w-140 mt-16">
      <menu className="flex items-center justify-end gap-4 my-4">
        <li>
          <button onClick={onCancel} className="text-stone-800 hover:text-stone-950">Cancel</button>
        </li>
        <li>
          <button onClick={handleSave} className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950">Save</button>
        </li>
      </menu>
      <div>
        <Input type="text" required label="Title" ref={title}/>
        <Input type="text" required label="Description" textarea ref={description} />
        <Input type="date" required label="Due Date" ref={dueDate} />
      </div>
    </div>
  )
}

export default NewProject