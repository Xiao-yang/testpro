import {
	requestApp
} from "./request.js"

//添加仓库/requestApp/warehouse_update/
export function addWarehouse(params) {
	return requestApp('api/warehouse_create/', params)
}
// 仓库列表
export function warehouseList(params) {
	return requestApp('api/warehouse_list/', params)
}
// 修改仓库
export function editWarehouse(params) {
	return requestApp('api/warehouse_update/', params)
}
// 盘点
export function goodsInventory(params) {
	return requestApp('api/goods_inventory/', params)
}

export function warehouseSetCurrent(params) {
	return requestApp('api/warehouse_set_current/', params)
}

export function warehouseCurrent(params) {
	return requestApp('api/warehouse_current/', params)
}

export function merchantMallOrderList(params) {
	return requestApp('zr/merchant_mall_order_list/', params)
}

export function merchantMallOrderDetail(params) {
	return requestApp('zr/merchant_mall_order_detail/', params)
}

export function purchaseOrderStorage(params) {
	return requestApp('api/purchase_order_storage/', params)
}

export function mallOrderOutbound(params) {
	return requestApp('api/mall_order_outbound_v3/', params)
}

export function purchaseOrderExpressCreate(params) {
	return requestApp('api/purchase_order_express_create/', params)
}

export function mallOrderExpressCreate(params) {
	return requestApp('api/mall_order_express_create/', params)
}

export function goodsInventoryV2(params) {
	return requestApp('api/goods_inventory_v2/', params)
}

export function merchantWarehouseGoodsList(params) {
	return requestApp('zr/merchant_warehouse_goods_list/', params)
}

export function merchantWarehouseAllocationCreate(params) {
	return requestApp('zr/merchant_warehouse_allocation_create/', params)
}
export function merchantWarehouseAllocationUpdate(params) {
	return requestApp('zr/merchant_warehouse_allocation_update/', params)
}
export function merchantWarehouseAllocationList(params) {
	return requestApp('zr/merchant_warehouse_allocation_list/', params)
}
export function merchantWarehouseAllocationDetail(params) {
	return requestApp('zr/merchant_warehouse_allocation_detail/', params)
}
export function merchantWarehouseAllocationOutbound(params) {
	return requestApp('zr/merchant_warehouse_allocation_outbound/', params)
}
export function merchantWarehouseAllocationEntry(params) {
	return requestApp('zr/merchant_warehouse_allocation_entry/', params)
}
export function merchantWarehouseAllocationExpressCreate(params) {
	return requestApp('zr/merchant_warehouse_allocation_express_create/', params)
}

export function merchantMyNotifyMessageList(params) {
	return requestApp('zr/merchant_my_notify_message_list/', params)
}

export function merchantMyNotifyMessageDelete(params) {
	return requestApp('zr/merchant_my_notify_message_delete/', params)
}

export function merchantMyNotifyMessageDetail(params) {
	return requestApp('zr/merchant_my_notify_message_detail/', params)
}

export function merchantNotifyMessageReadStatus(params) {
	return requestApp('zr/merchant_notify_message_read_status/', params)
}

export function merchantWarehouseGoodsAdd(params) {
	return requestApp('zr/merchant_warehouse_goods_add/', params)
}

export function merchantApiGoodsList(params) {
	return requestApp('zr/merchant_api_goods_list/', params)
}

export function mallOrderInboundRefundList(params) {
	return requestApp('zr/mall_order_inbound_refund_list/', params)
}

export function mallOrderInboundRefundEntry(params) {
	return requestApp('zr/mall_order_inbound_refund_entry/', params)
}

export function mallOrderInboundRefundDetail(params) {
	return requestApp('zr/mall_order_inbound_refund_detail/', params)
}

export function merchantWarehouseByManager(params) {
	return requestApp('zr/merchant_warehouse_by_manager/', params)
}

export function merchantWarehouseInventoryChange(params) {
	return requestApp('zr/merchant_warehouse_inventory_change_v2/', params)
}

export function merchantMyNotifyMessageRead(params) {
	return requestApp('zr/merchant_my_notify_message_read/', params)
}

export function merchantMallOrderGoodsList(params) {
	return requestApp('zr/merchant_mall_order_goods_list/', params)
}

export function merchantGoodsWarehouseInfoAggregationByDateView(params) {
	return requestApp('zr/merchant_goods_warehouse_info_aggregation_by_date_view/', params)
}

export function merchantWarehouseEntryList(params) {
	return requestApp('zr/merchant_warehouse_entry_list/', params)
}

export function merchantOrderGoodsList(params) {
	return requestApp('zr/merchant_order_goods_list/', params)
}

export function orderOutbound(params) {
	return requestApp('api/order_outbound/', params)
}

export function logisticsRouteStatus(params) {
	return requestApp('api/logistics_route_status/', params)
}

export function logisticsRouteList(params) {
	return requestApp('api/logistics_route_list/', params)
}