export const handlePush = (res) => {
	if(res.type === 'order'){
		uni.navigateTo({
			url: `/pages/order/orderDetail?id=${res.data.order_id}&type=purchase`
		})
	} else if(res.type === 'pay'){
		uni.navigateTo({
			url: `/pages/order/orderDetail?id=${res.data.order_id}&type=purchase`
		})
	} else if(res.type === 'goods'){
		uni.showLoading({
			title: '加载中'
		});
		uni.navigateTo({
			url: "/pages/goods/goodsInfo?id=" + res.data.goods_id
		})
	} else if(res.type === 'notify'){
		uni.navigateTo({
			url: "/pages/warehouse/notify/index"
		})
	}
}