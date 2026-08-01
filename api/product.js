import {
	api,
	api1,
	requestApp
} from "./request.js"

import Vue from 'vue'

const test = Vue.prototype.$test;

/* 商品相关接口 */

/* 获取某商家的采购商品 */
export function getSuppliersProduct(params) {
	return api1('sale/suppliers/products',params)
}

/* 获取SPU列表(APP) */
export function productSpuList(data) {
	return api1('product_info/spu/list_app/v2', data);
}

/* 修改商品状态(APP) */
export function changeSpuStatus(data) {
	return api1('product_info/change_spu_status', data);
}

/* 热销榜单 */
export function getTopList(data) {
	return api('top_selling_list/list_app', data);
}

/* 宝乡通精选商品 */
export function getRecommendProduct(data) {
	return api1('select_product/product_list', data);
}

/* 公域商品 */
export function getProductList(data) {
	return api1('select_product/product', data);
}

/*  */
export function getAllSuppliersPorduct(params) {
	return api1('sale/suppliers/products_bulk', params);
}

// 获取公域商品详情
export function getPublicProductDetail(params) {
	return api1('select_product/product_detail', params);
} 
// 获取积分商品详情
export function getIntegralProductDetail(params) {
	return api1('select_product/integral_product_detail', params);
} 

// 获取私域商品详情
export function getProductDetail(params) {
	return api1('sale/product/detail/init', params);
} 
// 判断是否关注
export function attentionCheck(params) {
	return api1('attention/check', params);
} 
// 关注
export function attentionAdd(params) {
	return api1('attention/add', params);
} 
// 取消关注
export function attentionDelete(params) {
	return api1('attention/delete', params);
} 

// 商品管理列表
export function getProxyProductLsit(params) {
	return api('proxy_product/org_product_list', params);
} 

// 获取规格单位
export function getAllCustomUnit(params) {
	return api('proxy_product/all_custom_unit', params);
} 

// 获取类目
export function getClassifyList(params) {
	return api('industry/classify_list', params);
}

// 获取店铺分类
export function getOrgClassifyList(params) {
	return api('product_classify/org_classify_list', params);
}
// 获取分类下的商品
export function getSelectProduct(params) {
	return api('product_classify/get_classify_product', params);
}

//获取商品详情
export function getProxyProductDetail(params) {
	return api('proxy_product/product_detail', params);
}

//删除商品
export function deleteProxyProduct(params) {
	return api('proxy_product/delete', params);
}

//编辑商品
export function updateProxyProduct(params) {
	return api('proxy_product/update_product', params);
}
//新增商品
export function addProxyProduct(params) {
	return api('proxy_product/add_product', params);
}
//更新分类
export function updateOrgClassify(params) {
	return api('product_classify/update_org_classify', params);
}

//新增分类、
export function addOrgClassify(params) {
	return api('product_classify/add_org_classify', params);
}

//删除分类
export function deleteOrgClassify(params) {
	return api('product_classify/delete_org_classify', params);
}

//新增规格
export function addCustomUnit(params) {
	return api('proxy_product/add_custom_unit', params);
}

// 获取商品分类
export function classify_list(params) {
	return api('industry/classify_list', params);
}
// 获取通讯里面的好友
export function relations_list(params) {
	return api1('relations/product/user/relations', params);
}
// 新增商品
export function insertProduct(params) {
	return api1('product_info/insert/product/info/v2', params);
}
// 编辑商品
export function updateProduct(params) {
	return api1('product_info/update/product/v2', params);
}
// 获取商品详情
export function productInfo(params) {
	return api1('product_info/get/product_info', params);
}
// 删除商品
export function removeProduct(params) {
	return api1('product_info/delete/product', params);
}
// 删除商品
export function getShopCarList(params) {
	return api1('sale/shopcart/list', params);
}

// 商家常用三级分类
export function commonClassify(params) {
	return api('product_classify/get_use_classify', params);
}

// 根据标题自动获取分类
export function titleClassify(params) {
	return api('search/title_classify', params);
}

// 搜索商品分类
export function searchClassify(params) {
	return api('search/classify', params);
}

// 搜索商品分类
export function createSkuPrice(params) {
	return api('product_info/create/sku/price', params);
}

 // 获取热词
 export function getSearchHotWords(params) {
 	return api('search/search_hot_words', params);
 }
  
 // 宝乡通首页商品搜索
 export function getSearchProductList(params) {
 	return api('search/product_list', params);
 }
 
 // 宝乡通首页机构搜索
 export function getSearchOrgList(params) {
 	return api('search/org_list', params);
 }
 
 //获取商品分类属性
 export function getProductAttribute(params) {
 	return api('product_classify_params/list_level2_params', params);
 }
 
 //获取商品分类属性
 export function getSelectProductList(params) {
 	return api('select_product/select_product_list', params);
 }
 
 //校验商家是否存在对应分类没有认证
 export function judgeOrgApply(params) {
 	return api('business_qualification/judge_org_apply', params);
 }
 
 //商品引用列表
 export function searchQuoteProductList(params) {
 	return api('search/quote_product_list', params);
 }
 
 // 获取推广站商品详情
 export function getFeatureProductDetail(params) {
 	return api1('select_product/characteristic_product_detail', params);
 } 
 
 
 
 
 
 
 
 