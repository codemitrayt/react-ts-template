/*
useReducer: Managing Complex State ⚙️
useReducer is a React hook for managing state in a more structured way, especially when dealing with complex state logic. It's an alternative to useState and is particularly useful when the next state depends on the previous one.

Concept: useReducer manages state transitions using a reducer function.
Reducer Function: A reducer is a pure function that takes the current state and an action as arguments and returns the new state.
Dispatch: You dispatch actions to trigger state updates.

*/

import { format } from 'date-fns'
import { Trash2 } from 'lucide-react'
import React, { useReducer } from 'react'

import { Button } from '@/components/ui/button'

import AddTodo from './components/add-todo'
import type { TodoFormData } from './components/todo-schema'

interface Todo {
  id: string
  title: string
  description?: string
  date: Date
}

interface InitialState {
  todos: Todo[]
}

const initialState: InitialState = {
  todos: [],
}

type Action =
  | { type: 'CREATE'; payload: Todo }
  | { type: 'UPDATE'; payload: Todo }
  | { type: 'DELETE'; payload: string }
  | { type: 'GET'; payload: string }
  | { type: 'LIST' }
  | { type: 'DELETE_ALL' }

const todoReducer = (state: InitialState, action: Action): InitialState => {
  switch (action.type) {
    case 'CREATE':
      return { ...state, todos: [...state.todos, action.payload] }
    case 'UPDATE':
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id ? action.payload : todo
        ),
      }
    case 'DELETE':
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      }
    case 'DELETE_ALL':
      return {
        ...state,
        todos: [],
      }
    case 'GET':
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id === action.payload),
      }
    case 'LIST':
      return state
    default:
      return state
  }
}

const ReducerDemo: React.FC = () => {
  const [state, dispatch] = useReducer(todoReducer, initialState)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 justify-center">
        <AddTodo
          onTodoCreated={(data: TodoFormData) => {
            dispatch({
              type: 'CREATE',
              payload: { ...data, id: new Date().getTime().toString() },
            })
          }}
        />

        <Button onClick={() => dispatch({ type: 'DELETE_ALL' })}>
          <Trash2 /> Delete Todos
        </Button>
      </div>

      <div className="grid grid-cols-4 gap-3 w-full">
        {state.todos.map((todo) => (
          <div className="rounded-lg border bg-gray-100 p-3" key={todo.id}>
            <h1 className="font-medium text-base">{todo.title}</h1>
            <h1 className="text-sm text-muted-foreground">
              {todo?.description}
            </h1>
            <div className="flex items-center justify-between w-full">
              <span className="text-xs text-gray-400">
                {format(todo.date, 'PPP')}
              </span>
              <div className="flex items-center gap-1 justify-center">
                <Button
                  size="icon"
                  onClick={() => dispatch({ type: 'DELETE', payload: todo.id })}
                >
                  <Trash2 />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ReducerDemo
