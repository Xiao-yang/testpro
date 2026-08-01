import {
	requestApp
} from "./request.js"

export function bxtRechargeList(params) {
	return requestApp('api/bxt_recharge_list/', params)
}

export function bxtDevicePayList(params) {
	return requestApp('api/bxt_device_pay_list/', params)
}
