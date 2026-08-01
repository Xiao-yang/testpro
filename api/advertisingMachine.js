import {
	requestApp,
	requestCsApp
} from "./request"
// 发布前记得修改  （user.js）接口环境 request——CsApp  ad/改ad/

// 广告机相关
// 广告设备列表
export function getAdList(params) {
	return requestApp('ad/device_list/', params)
}
export function getAdRegister(params) {
	return requestApp('ad/device_register/', params)
}
export function getAdUpdate(params) {
	return requestApp('ad/device_update/', params)
}
// 广告流列表(广告列表)
export function streamAdList(params) {
	return requestApp('ad/stream_ad_list/', params)
}
export function streamAdRegister(params) {
	return requestApp('ad/stream_ad_create/', params)
}
export function streamAdUpdate(params) {
	return requestApp('ad/stream_ad_update/', params)
}

// 广告流播放列表
export function AdPlayList(params) {
	return requestApp('ad/stream_ad_play_list/', params)
}
export function AdPlayCreate(params) {
	return requestApp('ad/stream_ad_play_list_create/', params)
}
export function  AdPlayUpdate(params) {
	return requestApp('ad/stream_ad_play_list_update/', params)
}
export function  AdPlayDetail(params) {
	return requestApp('ad/stream_ad_play_list_detail/', params)
}

// 获取标签列表
export function AdtagList(params) {
	return requestApp('ad/tag_list/', params)
}
// 获取资源列表
export function AdResourceList(params) {
	return requestApp('ad/resource_list/', params)
}
export function AdResourceCreate(params) {
	return requestApp('ad/resource_create/', params)
}
export function AdResourceUpdate(params) {
	return requestApp('ad/resource_update/', params)
}
// 广告设备播放列表
export function AddevicePlayList(params) {
	return requestApp('ad/stream_ad_device_play_list/', params)
}
export function AddevicePlayCreate(params) {
	return requestApp('ad/stream_ad_device_play_list_create/', params)
}
export function AddevicePlayUpdate(params) {
	return requestApp('ad/stream_ad_device_play_list_update/', params)
}
// 设备广播资源
export function Adbroadcast(params) {
	return requestApp('ad/broadcast_resource/', params)
}
// 设备状态信息
export function AddeviceInfo(params) {
	return requestApp('ad/device_info/', params)
}
// 设备请求快照
export function AddeviceRequestSnap(params) {
	return requestApp('ad/device_request_snap_shot/', params)
}
// 设备请求回报
export function AddeviceReport(params) {
	return requestApp('ad/device_request_report/', params)
}
// 设备请求Menu
export function AddeviceReportMenu(params) {
	return requestApp('ad/device_request_menu/', params)
}
// 设备请求调整音量
export function AddeviceReportVolume(params) {
	return requestApp('ad/device_request_volume/', params)
}