import {
	requestApp
} from "./request.js"

// 小程序店配置信息更新
export function miniShopConfigInfo(params) {
	return requestApp('api/mini_shop_config_info/', params)
}

export function miniShopConfigUpdate(params) {
	return requestApp('api/mini_shop_config_update/', params)
}

export function miniShopDeliveryInfoUpdate(params) {
	return requestApp('api/mini_shop_delivery_info_update/', params)
}

export function miniShopCategoryList(params) {
	return requestApp('api/mini_shop_category_list/', params)
} 

export function miniShopCategoryCreate(params) {
	return requestApp('api/mini_shop_category_create/', params)
}

export function miniShopCategoryUpdate(params) {
	return requestApp('api/mini_shop_category_update/', params)
}

export function miniShopCategoryDetail(params) {
	return requestApp('api/mini_shop_category_detail/', params)
}

export function miniShopCategoryDelete(params) {
	return requestApp('api/mini_shop_category_delete/', params)
}

export function miniShopCategoryGoodsList(params) {
	return requestApp('api/mini_shop_category_goods_list/', params)
}

export function miniShopAllGoodsList(params) {
	return requestApp('api/mini_shop_all_goods_list/', params)
}

export function miniShopAllGoodsUpdate(params) {
	return requestApp('api/mini_shop_all_goods_update/', params)
}

export function miniShopCategoryGoodsRelationCreate(params) {
	return requestApp('api/mini_shop_category_goods_relation_create/', params)
}

export function miniShopCategoryGoodsRelationDelete(params) {
	return requestApp('api/mini_shop_category_goods_relation_delete/', params)
}
// export function miniShopCategoryList(params) {
// 	return requestApp('api/mini_shop_category_list/', params)
// }

// export function miniShopCategoryList(params) {
// 	return requestApp('api/mini_shop_category_list/', params)
// }
export function mallMiniOrderCreate(params) {
	return requestApp('api/mall_mini_order_create/', params)
}

export function miniProgramActivationApplicationUpdate(params) {
	return requestApp('api/mini_program_activation_application_update/', params)
}

export function miniProgramActivationApplicationList(params) {
	return requestApp('api/mini_program_activation_application_list/', params)
}

export function miniProgramActivationApplicationDetail(params) {
	return requestApp('api/mini_program_activation_application_detail/', params)
}

export function miniProgramActivationApplicationToggleState(params) {
	return requestApp('api/mini_program_activation_application_toggle_state/', params)
}

export function miniProgramActivationApplicationFeedbackList(params) {
	return requestApp('api/mini_program_activation_application_feedback_list/', params)
}