import {
	requestApp
} from "./request.js"

//添加公司
export function addCompany(params) {
	return requestApp('api/company_create/', params)
}

// 编辑
export function editCompany(params) {
	return requestApp('api/company_update/', params)
}

// 详情
export function detailCompany(params) {
	return requestApp('api/company_detail/', params)
}

export function setPassword(params) {
	return requestApp('api/set_password/', params)
}

export function sendResetCode(params) {
	return requestApp('api/send_reset_code/', params)
}

// 员工接口
export function employeeList(params) {
	return requestApp('api/employee_list/', params)
}

export function employeeListV2(params) {
	return requestApp('api/employee_list_v2/', params)
}

export function employeeCreate(params) {
	return requestApp('api/employee_create/', params)
}

export function employeeUpdate(params) {
	return requestApp('api/employee_update/', params)
}

export function employeeDetail(params) {
	return requestApp('api/employee_detail/', params)
}

export function employeeLogin(params) {
	return requestApp('api/employee_login/', params)
}

export function cleanPassword(params) {
	return requestApp('api/clean_password/', params)
}

export function loginWithPassword(params) {
	return requestApp('api/login_with_password/', params)
}