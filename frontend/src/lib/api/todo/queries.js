// all Get apis in here

import { api } from "../axios"


export const FetchTodos = async () => {
    const res = await api.get('/todo')
    return res.data
}
