import Input from "./Input"

const Modal = ({ref, handleAddProject, projects}) => {
  return (
    <dialog ref={ref}  className="backdrop:bg-stone-900/90 p-4 rounded-md shadow-md">
        <div className="w-[35rem] mt-16">
            <menu className="flex items-center justify-end gap-4 my-4">
                <li>
                    <button  className="text-stone-800 hover:text-stone-950">Cancel</button>
                </li>
                <li>
                    <button onClick={handleAddProject} className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950">Save</button>
                </li>
            </menu>
            <div>
                <Input type="text" label="Title" />
                <Input  label="Description" textarea />
                <Input type="date" label="Due Date" />
            </div>
        </div>
    </dialog>
  )
}

export default Modal