import {
	requestApp
} from "./request.js"

export function roleCreate (params) {
	return requestApp('api/role_create/', params)
}

export function roleUpdate (params) {
	return requestApp('api/role_update/', params)
}

export function roleList(params) {
	return requestApp('api/role_list/', params)
}

export function roleDetail (params) {
	return requestApp('api/role_detail/', params)
}

export function userRoleList(params) {
	return requestApp('api/user_role_list/', params)
}

export function setUserRole(params) {
	return requestApp('api/set_user_role/', params, 1)
}

export function getRolePermission(params) {
	return requestApp('api/get_role_permission/', params)
}

export function setRolePermission(params) {
	return requestApp('api/set_role_permission/', params, 1)
}

export function getUserPermission(params) {
	return requestApp('api/get_user_permission/', params)
}

export function setUserPermission(params) {
	return requestApp('api/set_user_permission/', params, 1)
}

export function userPermission(params) {
	return requestApp('api/user_permission/', params, 1)
}

export function merchantUserCurrentRole(params) {
	return requestApp('zr/merchant_user_current_role/', params)
}