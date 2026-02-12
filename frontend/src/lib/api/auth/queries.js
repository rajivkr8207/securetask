import { api } from "../axios"


export const ProfileUser = async () => {
    const res = await api.get('/auth/profile')
    return res.data
}

export const AuthUser = async () => {
    const res = await api.get('/auth/me')
    return res.data
}