import {
	requestApp,
	api,
	api1
} from "./request.js"

export function chatList(params) {
	return requestApp('api/chat_list/', params)
}

export function chatCreate(params) {
	return requestApp('api/chat_create/', params)
}

export function chatDelete(params) {
	return requestApp('api/chat_delete/', params)
}