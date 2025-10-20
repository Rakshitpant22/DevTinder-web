import io from 'socket.io-client'
import { BASE_URL } from './constants'

let socket = null
export const createSocketConnection = ()=>{
    if (!socket) {
        // use BASE_URL for socket connection; remove trailing slash if present
        const url = BASE_URL.replace(/\/$/, '')
        socket = io(url)
    }
    return socket
}