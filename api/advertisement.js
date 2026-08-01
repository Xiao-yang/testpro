import {
	requestApp
} from "./request.js"

import Vue from 'vue'

export function adList (data) {
	return requestApp('ad/ad_list/', data)
}

export function adDeviceRegister (data) {
	return requestApp('ad/device_register', data)
}

export function publicStreamAdPlayList (data) {
	return requestApp('ad/public_stream_ad_play_list/', data)
}

export function shortVideoListView (data) {
	return requestApp('zr/short_video_list_view/', data)
}

export function shortVideoListDetail (data) {
	return requestApp('zr/short_video_list_detail/', data)
}

export function shortVideoListUpdate (data) {
	return requestApp('zr/short_video_list_update/', data)
}

export function shortVideoListCreate (data) {
	return requestApp('zr/short_video_list_create/', data)
}

export function shortVideoListDeleteBath (data) {
	return requestApp('zr/short_video_list_delete_bath/', data)
}

export function shortVideoClassificationList (data) {
	return requestApp('zr/short_video_classification_list/', data)
}