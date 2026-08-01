import {
	requestApp,
	api
} from "./request.js"

import Vue from 'vue'

// 云打印列表
export function cloudPrintList(params) {
	return requestApp('api/cloud_print_list/', params)
}

// 云打印创建
export function cloudPrintTaskCreate(params) {
	return requestApp('api/cloud_print_task_create/', params)
}