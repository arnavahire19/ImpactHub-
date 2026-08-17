"use client"

import * as React from "react"

const TOAST_LIMIT = 5
const TOAST_REMOVE_DELAY = 5000

export type ToastActionElement = React.ReactElement<{
  altText: string
}>

export type ToastType = "default" | "success" | "destructive"

export type ToastProps = {
  id: string
  title?: string
  description?: string
  action?: ToastActionElement
  type?: ToastType
}

type ActionType =
  | {
      type: "ADD_TOAST"
      toast: ToastProps
    }
  | {
      type: "DISMISS_TOAST"
      toastId?: ToastProps["id"]
    }
  | {
      type: "REMOVE_TOAST"
      toastId?: ToastProps["id"]
    }

type State = {
  toasts: Toast[]
}

type Toast = {
  id: string
  title?: string
  description?: string
  action?: ToastActionElement
  type?: ToastType
}

const toastTimeouts = new Map<string, ReturnType<typeof setTimeout>>()

const reducer = (state: State, action: ActionType): State => {
  switch (action.type) {
    case "ADD_TOAST":
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT),
      }
    case "DISMISS_TOAST": {
      const { toastId } = action
      if (toastId) {
        toastTimeouts.has(toastId) && clearTimeout(toastTimeouts.get(toastId))
      } else {
        state.toasts.forEach((toast) => {
          toastTimeouts.has(toast.id) && clearTimeout(toastTimeouts.get(toast.id))
        })
      }
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== toastId),
      }
    }
    case "REMOVE_TOAST":
      return {
        ...state,
        toasts: action.toastId ? state.toasts.filter((t) => t.id !== action.toastId) : [],
      }
  }
}

const listeners: Array<(state: State) => void> = []

let memoryState: State = { toasts: [] }

function dispatch(action: ActionType) {
  memoryState = reducer(memoryState, action)
  listeners.forEach((listener) => {
    listener(memoryState)
  })
}

type ToastOptions = Omit<ToastProps, "id">

function toast({ ...options }: ToastOptions) {
  const id = Math.random().toString(36).substring(2, 9)
  const update = (props: ToastProps) =>
    dispatch({
      type: "ADD_TOAST",
      toast: { ...props, id },
    })
  const dismiss = () => dispatch({ type: "DISMISS_TOAST", toastId: id })

  dispatch({
    type: "ADD_TOAST",
    toast: {
      ...options,
      id,
    },
  })

  if (TOAST_REMOVE_DELAY > 0) {
    const timeout = setTimeout(() => {
      dismiss()
      toastTimeouts.delete(id)
    }, TOAST_REMOVE_DELAY)
    toastTimeouts.set(id, timeout)
  }

  return {
    id: id,
    dismiss,
    update,
  }
}

function useToast() {
  const [state, setState] = React.useState<State>(memoryState)

  React.useEffect(() => {
    listeners.push(setState)
    return () => {
      const index = listeners.indexOf(setState)
      index > -1 && listeners.splice(index, 1)
    }
  }, [state])

  return {
    ...state,
    toast,
    dismiss: (toastId?: string) => dispatch({ type: "DISMISS_TOAST", toastId }),
  }
}

export { useToast, toast }
