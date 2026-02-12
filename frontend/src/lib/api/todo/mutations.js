import { api } from "../axios"


export const AddTodos = async (data) => {
    const res = await api.post('/todo',data)
    return res.data
}

export const DeletTodo = async (id) => {
    const res = await api.delete(`/todo/${id}`)
    return res.data
}

export const UpdateTodo = async (id , data) => {
    const res = await api.put(`/todo/${id}`,data)
    return res.data
}

export const CompletedTodo = async (id) => {
    const res = await api.patch(`/todo/${id}`)
    return res.data
}
