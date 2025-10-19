import { useState } from 'react'
import { Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

import TodoForm from './todo-form'
import { type TodoFormData } from './todo-schema'

interface AddTodoProps {
  onTodoCreated: (data: TodoFormData) => void
  initialData?: TodoFormData
}

const AddTodo = ({ onTodoCreated, initialData }: AddTodoProps) => {
  const [isOpen, setIsOpen] = useState(false)

  const handleSubmit = (data: TodoFormData) => {
    onTodoCreated(data)
    setIsOpen(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <Button onClick={() => setIsOpen(true)} className="gap-2" size="lg">
        <Plus className="h-5 w-5" />
        Add Todo
      </Button>

      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {initialData ? 'Edit Todo' : 'Create New Todo'}
          </DialogTitle>
          <DialogDescription>
            {initialData
              ? 'Update your todo details below'
              : 'Add a new todo to your list. Fill in the required fields.'}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <TodoForm initialData={initialData} onSubmit={handleSubmit} />
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default AddTodo
