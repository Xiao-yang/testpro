<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box" :style="{ 'height': `calc(100vh - ${statusBarHeight + 44}px)`}" v-if="dataList.length > 0">
		<view class="tip" :style="{ 'top': `${statusBarHeight + 44}px`}">
			<view class="tip_text">
				提示：不支持多店铺或不同活动商品同时下单
			</view>
			<view class="tip_btn" @click="handelIsAdmin">
				{{isAdmin?'管理':'完成'}}
			</view>
		</view>
		<view style="width: 100%;height: 70rpx;"></view>
		<view class="shop" v-for="(item, index) in dataList" :key="index">
			<view class="shop_info">
				{{item[0].goods_list[0].shop_name}}
			</view>
			<view class="shop_goods">
				<view class="shop_goods_box" v-for="(pIt, pI) in item" :key="pI">
					<view class="shop_goods_title">
						<u-checkbox-group>
							<u-checkbox activeColor="#00a0ac" ref="checkBox" shape="circle" :checked="pIt.common_check"
								@change="handleCheckAll($event, index, pIt, pI)"></u-checkbox>
						</u-checkbox-group>
						<view class="shop_goods_title_name">
							<view>
								{{pIt.member_day_info.name ? pIt.member_day_info.name : '普通商品（非活动商品）'}}
							</view>
							<view class="bc-line-1" v-if="pIt.member_day_info && (pIt.member_day_info.coupon_status == -1 || pIt.member_day_info.coupon_amount_status == -1 || pIt.member_day_info.card_status == -1)">
								{{pIt.member_day_info.coupon_status == -1 ? pIt.member_day_info.coupon_status_info : ''}}{{pIt.member_day_info.coupon_amount_status == -1 ? pIt.member_day_info.coupon_amount_status_info : ''}}{{pIt.member_day_info.card_status == -1 ? pIt.member_day_info.card_status_info : ''}}
							</view>
						</view>
					</view>
					<u-checkbox-group shape="circle" placement="column">
						<view class="shop_goods_item" v-for="(it, i) in pIt.goods_list" :key="it.cart_id">
							<u-checkbox activeColor="#00a0ac" shape="circle"
								:disabled="!isAdmin ? false : (it.goods_status !== 1 || Number(it.goods_price) <= 0)" :checked="it.check"
								@change="handleCheck(it, i, index, pI)"></u-checkbox>
							<view class="goods_image" @click.stop="handleGoods(it)">
								<image v-if="it.goods_image" :src="handleImgUrl(it.goods_image)" mode=""></image>
								<image v-else src="/static/images/status/noimg.png" mode=""></image>
							</view>
							<view class="goods_detail_info">
								<view :style="{color: (it.goods_status !== 1 || Number(it.goods_price) <= 0) ? '#ccc' : '#202122'}" class="name bc-line-2" @click.stop="handleGoods(it)">
									<text class="self" v-if="it.goods_owner && it.goods_owner == 18">自营</text>
									<text class="self1" v-if="it.label_info && it.label_info.b == 1">次日达</text>
									<text v-if="it.goods_status !== 1 || Number(it.goods_price) <= 0">(商品已失效)</text>
									{{it.goods_name}}
								</view>
								<view class="price">
									<text :style="{color: (it.goods_status !== 1 || Number(it.goods_price) <= 0) ? '#ccc' : '#fa5b07'}">¥{{it.goods_price}}</text>
									<view v-if="isAdmin && it.goods_status === 1 && Number(it.goods_price) > 0">
										<u-number-box min="1" max="99999" inputWidth="40" buttonSize="15" integer
											iconStyle="background-color: #fff" v-model="it.count"
											@change="handleChangeSum($event, it)">
											<text slot="input" class="number_input" 
											@click="handleShowInput(index,pI,i,it)">{{it.count}}</text>
										</u-number-box>
									</view>
								</view>
								<view class="goods_detail_info_tip2" v-if="it.member_day_info && it.member_day_info.full_reduction_setting_info" @click="handleGoActivity(it.member_day_info.id)">
									<text class="bc-line-1">{{it.member_day_info.full_reduction_setting_info}}</text>
									<image src="/static/next1.png" mode=""></image>
								</view>
								<view class="goods_detail_info_tip3" v-if="it.source === 2 && it.member_day_limit_count > 0">
									库存：{{(it.member_day_limit_count - it.member_day_sales_count) <= 0 ? '该商品已售罄' : (it.member_day_limit_count - it.member_day_sales_count) + '件'}}
								</view>
								<view class="goods_detail_info_tip3" v-if="it.source === 2 && (it.member_day_max_count > 0 || it.member_day_min_count > 0)">
									限购：<text style="color: #ff5301;margin-right: 20rpx;" v-if="it.member_day_min_count > 0">最低采购{{it.member_day_min_count}}件</text><text style="color: #ff5301;" v-if="it.member_day_max_count > 0">限购{{it.member_day_max_count}}件</text>
								</view>
							</view>
						</view>
					</u-checkbox-group>
				</view>
			</view>
		</view>
		<view class="total">
			<view class="check_all" v-show="!isAdmin">
				<u-checkbox-group>
					<u-checkbox activeColor="#00a0ac" label="全选" name="全选" shape="circle" :checked="checkAll"
						@change="handleAll($event)">
					</u-checkbox>
				</u-checkbox-group>
			</view>
			<view class="total_box"></view>
			<view class="result" v-if="isAdmin">
				<view>
					<view style="text-align: right;">
						<text>共{{selectedCartSummary.totalCount}}件</text>
						<text>合计:</text>
						<text>¥{{computedData.allPrice}}</text>
					</view>
					<view style="text-align: right;margin-right: 20rpx;line-height: 24rpx;" @click="handleShowTip">
						<text style="color: #fa5b07;font-size: 24rpx;">共减¥{{computedData.allDiscount}} | 明细</text>
					</view>
				</view>
				<view class="btn" :class="{active: selectedCartSummary.totalCount > 0 ?true: false}" @click="handelPay">
					去结算
				</view>
			</view>
			<view class="result" v-else>
				<view class="btn" :class="{active: selectedCartSummary.totalCount > 0 ?true: false}" @click="handelDelGoods">
					删除
				</view>
			</view>
		</view>
		<view style="width: 100%;height: 120px;"></view>
		<view class="pop" v-show="show" @click="show = false">
			<view class="pop_content" @click.stop>
				<view class="pop_title">
					修改购买数量
				</view>
				<view class="pop_input">
					<input type="number" v-model="showData.num" />
				</view>
				<view class="pop_btn">
					<view class="" @click="show = false">
						取消
					</view>
					<view class="" @click="handleCommitInput">
						确定
					</view>
				</view>
			</view>
		</view>
		<view class="pop_tip" v-show="showTip" @click="showTip = false">
			<view class="pop_content" @click.stop>
				<view class="pop_title">
					<view class="">
						金额明细
					</view>
					<view class="">
						实际优惠金额请以下单页为准
					</view>
				</view>
				<view class="pop_cell">
					<view class="left">
						商品总价
					</view>
					<view class="right">
						<text>¥</text>{{cartSummary.originalTotal}}
					</view>
				</view>
				<view class="pop_cell">
					<view class="left">
						共减
					</view>
					<view class="right" style="color: #fa5b07;">
						<text>减¥</text>{{computedData.allDiscount}}
					</view>
				</view>
				<view style="max-height: 35vh;overflow-y: scroll;" v-if="cartSummary.appliedDiscounts && cartSummary.appliedDiscounts.length > 0">
					<view class="pop_cell" style="color: #363636;font-size: 28rpx;" v-for="(item, index) in cartSummary.appliedDiscounts" :key="index">
						<view class="left bc-line-1">
							{{item.activityName}}
						</view>
						<view class="right" style="color: #fa5b07;font-size: 28rpx;">
							<text>减¥</text>{{item.discount}}
						</view>
					</view>
				</view>
				<view style="max-height: 35vh;overflow-y: scroll;" v-if="computedData.allCradPrice && computedData.allCradPrice > 0">
					<view class="pop_cell" style="color: #363636;font-size: 28rpx;">
						<view class="left bc-line-1">
							储值卡
						</view>
						<view class="right" style="color: #fa5b07;font-size: 28rpx;">
							<text>减¥</text>{{computedData.allCradPrice}}
						</view>
					</view>
				</view>
				<view class="pop_cell">
					<view class="left">
						合计
					</view>
					<view class="right">
						<text>¥</text>{{computedData.allPrice}}
					</view>
				</view>
			</view>
		</view>
	</view>
	<view class="null" v-else>
		<bc-loadmore status="empty" />
	</view>
</template>

<script>
	import {
		mallCartList,
		mallCartUpdate,
		mallCartDelete,
		cartGoodsTotalPricealCculate
	} from '@/api/mall.js'
	export default {
		data() {
			return {
				statusBarHeight: 0,
				dataList: [], // 购物车商品数据
				show: false,
				showTip: false,
				isAdmin: true,
				showData: {
					num: 1,
					index: 0,
					pI: 0,
					i: 0,
					cart_id: '',
					type: '',
					note: ''
				},
				computedData:{
					allPrice: 0, // 总价
					allDiscount: 0, // 共减
					allCradPrice: 0, // 储值卡
					allCradPrincipalPrice: 0, // 储值卡本金
					allCradBonusPrice: 0, // 储值卡优惠
					allminuPrice: 0 // 满减
				}
			}
		},
		created() {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.getMallCartList()
		},
		computed: {
			checkAll() {
				// 假设dataList是存储在data中的购物车数据
				if (!this.dataList || this.dataList.length === 0) return false;
				return this.dataList.every(inner =>
				    inner.every(item => item.common_check === true)
				)
			},
			// 选中商品的数组
			selectedItems() {
				// 遍历所有店铺的购物车数据
				return this.dataList.flatMap(innerArr =>
				    innerArr.flatMap(shop => shop.goods_list.filter(goods => goods.check === true))
				)
			},
			// 选中商品的总数量
			selectedTotalCount() {
				return this.selectedItems.reduce((total, item) => total + item.count, 0)
			},
			// 选中商品的总价格
			selectedTotalPrice() {
				return this.selectedItems.reduce((total, item) => {
					return total + item.goods_price * item.count
				}, 0)
			},
			cartSummary() {
				// 1. 按活动分组
				const activityGroups = {};
			
				this.selectedItems.forEach(item => {
					// 没有活动的商品
					if (!item.member_day_info || Object.keys(item.member_day_info).length === 0) {
						if (!activityGroups.normal) activityGroups.normal = [];
						activityGroups.normal.push(item);
						return;
					}
			
					// 有活动的商品按活动ID分组
					const activityId = item.member_day_info.id;
					if (!activityGroups[activityId]) {
						activityGroups[activityId] = {
							items: [],
							activity: item.member_day_info,
							originalAmount: 0,
							discountAmount: 0,
							appliedRule: null
						};
					}
					activityGroups[activityId].items.push(item);
				});
			
				// 2. 计算各组价格和优惠
				let originalTotal = 0;
				let finalTotal = 0;
				let totalDiscount = 0;
				const appliedDiscounts = [];
			
				// 处理每个活动组
				Object.values(activityGroups).forEach(group => {
					if (group.activity) {
						// 计算活动组原始总金额
						group.originalAmount = group.items.reduce((sum, item) => {
							return sum + Number(item.goods_price) * item.count;
						}, 0);
			
						originalTotal += group.originalAmount;
			
						// 应用满减规则
						const rules = group.activity.full_reduction_setting || [];
						let bestDiscount = 0;
						let appliedRule = null;
			
						// 找出适用的最大优惠规则
						rules.forEach(rule => {
							const ruleAmount = Number(rule.amount);
							const ruleDiscount = Number(rule.discount);
			
							if (group.originalAmount >= ruleAmount && ruleDiscount > bestDiscount) {
								bestDiscount = ruleDiscount;
								appliedRule = rule;
							}
						});
			
						// 记录应用的优惠
						group.discountAmount = bestDiscount;
						group.appliedRule = appliedRule;
			
						if (bestDiscount > 0) {
							appliedDiscounts.push({
								activityId: group.activity.id,
								activityName: group.activity.name,
								originalAmount: group.originalAmount,
								discount: bestDiscount,
								rule: appliedRule,
								items: group.items
							});
						}
			
						// 计算活动组最终金额
						const groupFinalAmount = group.originalAmount - bestDiscount;
						finalTotal += groupFinalAmount;
						totalDiscount += bestDiscount;
					} else {
						// 处理无活动商品
						const normalTotal = group.reduce((sum, item) => {
							return sum + Number(item.goods_price) * item.count;
						}, 0);
			
						originalTotal += normalTotal;
						finalTotal += normalTotal;
					}
				});
			
				// 3. 返回计算结果
				return {
					originalTotal: parseFloat(originalTotal.toFixed(2)),
					finalTotal: parseFloat(finalTotal.toFixed(2)),
					totalDiscount: parseFloat(totalDiscount.toFixed(2)),
					appliedDiscounts,
				};
			},
			// 返回包含所有需求数据的对象
			selectedCartSummary() {
				this.handleCompute(this.cartSummary.finalTotal, this.cartSummary.totalDiscount)
				return {
					selectedItems: this.selectedItems,
					totalCount: this.selectedTotalCount,
					totalPrice: this.cartSummary.finalTotal, // 保留两位小数
				}
			}
		},
		methods: {
			handleCompute(finalTotal, totalDiscount){
				if(finalTotal && finalTotal > 0){
					// 判断商品是否能用储值卡并且goods_owner是否等于18,如果不能用不调用计算cartGoodsTotalPricealCculate价格的接口,直接返回原价
					if(this.selectedItems[0].goods_owner != '18' || (this.selectedItems[0].member_day_info && this.selectedItems[0].member_day_info.card_status == -1)){
						this.computedData.allPrice = finalTotal
						this.computedData.allDiscount = totalDiscount
						this.computedData.allCradPrice = 0
						this.computedData.allCradPrincipalPrice = 0
						this.computedData.allCradBonusPrice = 0
						this.computedData.allminuPrice = totalDiscount
					}else{
						// 当处于删除状态时不用调用接口
						if(this.isAdmin){
							cartGoodsTotalPricealCculate({
								user_id: uni.getStorageSync('userInfo').user_id,
								price: finalTotal
							}).then(res => {
								this.computedData.allPrice = Number(Number(finalTotal) - Number(res.value_card_price)).toFixed(2)
								this.computedData.allDiscount = Number(Number(totalDiscount) + Number(res.value_card_price)).toFixed(2)
								this.computedData.allCradPrice = Number(res.value_card_price)
								this.computedData.allCradPrincipalPrice = Number(res.value_card_used_principal)
								this.computedData.allCradBonusPrice = Number(res.value_card_used_bonus)
								this.computedData.allminuPrice = Number(totalDiscount)
							}).catch(err => {
								// this.$toast(err.msg)
								this.computedData.allPrice = finalTotal
								this.computedData.allDiscount = totalDiscount
								this.computedData.allCradPrice = 0
								this.computedData.allCradPrincipalPrice = 0
								this.computedData.allCradBonusPrice = 0
								this.computedData.allminuPrice = totalDiscount
							})
						}
					}
				}else{
					this.computedData.allPrice = 0
					this.computedData.allDiscount = 0
					this.computedData.allCradPrice = 0
					this.computedData.allCradPrincipalPrice = 0
					this.computedData.allCradBonusPrice = 0
					this.computedData.allminuPrice = 0
				}
			},
			handleShowTip(){
				this.showTip = !this.showTip
			},
			// 去下单
			handelPay() {
				this.showTip = false
				if (this.selectedCartSummary.totalCount <= 0) {
					uni.showToast({
						title: '请选择商品',
						icon: 'error',
						duration: 2000,
					})
				} else {
					// 判断是否有商品超出限购
					let isLimit = this.findFirstOverLimitItem(this.selectedCartSummary.selectedItems)
					if(isLimit){
						this.$toast(isLimit.available)
						return
					}
					let units = this.selectedCartSummary.selectedItems.map(item => {
						return {
							price: item.goods_price,
							totalPrice: item.goods_price * item.count,
							qty: item.count,
							goods_name: item.goods_name,
							goods_id: Number(item.goods_id),
							cart_id: item.cart_id,
							goods_image: item.goods_image,
							shop_name: item.shop_name,
							shop_id: item.shop_id,
							source: item.source,
							day_id: item.member_day_info?.id,
							goods_owner: item.goods_owner,
							label_info: item.label_info,
							card_id: (item.member_day_info.card_list && item.member_day_info.card_list.length > 0) ? item.member_day_info.card_list[0] : ''
						}
					})
					let isDiscount = this.selectedCartSummary.selectedItems.some(item => item.source === 3)
					let str
					if(this.selectedCartSummary.selectedItems[0].member_day_info.id){
						str = `&isCoupon=${this.selectedCartSummary.selectedItems[0].member_day_info.coupon_status}&isCradAmount=${this.selectedCartSummary.selectedItems[0].member_day_info.coupon_amount_status}&isCrad=${this.selectedCartSummary.selectedItems[0].member_day_info.card_status}`
					}else{
						str = '&isCoupon=1&isCradAmount=1&isCrad=1'
					}
					uni.setStorageSync('pro_list', JSON.stringify(units))
					uni.navigateTo({
						url: `/pages/mall/order/commitOrder?type=cart` + (isDiscount ? '&isDiscount=1' : '') + str
					});
				}
			},
			findFirstOverLimitItem(cartItems) {
				for (const item of cartItems) {
					// source === 2活动商品限购 source === 2特价商品限购 
					if (item.source === 2 && item.member_day_max_count > 0) {
						if (item.count > item.member_day_max_count) {
							return {
								goods_name: item.goods_name,
								available: `${item.goods_name}限购${item.member_day_max_count}件,请调整购买数量`,
							};
						}
					}
					if (item.source === 2 && item.member_day_min_count > 0) {
						if (item.count < item.member_day_min_count) {
							return {
								goods_name: item.goods_name,
								available: `${item.goods_name}最低采购${item.member_day_min_count}件,请调整购买数量`,
							};
						}
					}
					if (item.source === 2 && item.member_day_limit_count > 0) {
						const remainingStock = item.member_day_limit_count - item.member_day_sales_count;
						if (item.count > remainingStock) {
							return {
								goods_name: item.goods_name,
								available: remainingStock <= 0 ? `${item.goods_name}已售罄` : `${item.goods_name}限购${remainingStock}件,请调整购买数量`
							};
						}
					}
					if (item.source === 3 && item.discount_max_count > 0) {
						if (item.count > item.discount_max_count) {
							return {
								goods_name: item.goods_name,
								available: `${item.goods_name}限购${item.discount_max_count}件,请调整购买数量`,
							};
						}
					}
					if (item.source === 3 && item.discount_min_count > 0) {
						if (item.count < item.discount_min_count) {
							return {
								goods_name: item.goods_name,
								available: `${item.goods_name}最低采购${item.discount_min_count}件,请调整购买数量`,
							};
						}
					}
					if (item.source === 3 && item.discount_limit_count > 0) {
						const remainingStock = item.discount_limit_count - item.discount_sales_count;
						if (item.count > remainingStock) {
							return {
								goods_name: item.goods_name,
								available: remainingStock <= 0 ? `${item.goods_name}已售罄` : `${item.goods_name}限购${remainingStock}件,请调整购买数量`
							};
						}
					}
				}
				return false; // 所有商品均未超限
			},
			// 删除选中的商品
			handelDelGoods(id) {
				if(this.selectedCartSummary.totalCount <= 0){
					uni.showToast({
						title: '请选择商品',
						icon: 'error',
						duration: 2000,
					})
					return
				}
				// 拿到选中的商品unit_id数组
				let cart_list = this.selectedCartSummary.selectedItems.map(item => item.cart_id)
				uni.showModal({
					title: '提示',
					content: '确定要删除选中的商品吗？',
					success: (res) => {
						if (res.confirm) {
							mallCartDelete({cart_list}).then(res => {
								uni.showToast({
									title: '删除成功',
									icon: 'success',
									duration: 2000,
								})
								this.isAdmin = !this.isAdmin
								// 刷新页面
								this.getMallCartList()
							})
						}
					}
				});
			},
			handleGoods(it){
				if(it.goods_status !== 1 || Number(it.goods_price) <= 0) return
				let str
				if(it.member_day_info.id){
					str = `&isCoupon=${it.member_day_info.coupon_status}&isCradAmount=${it.member_day_info.coupon_amount_status}&isCrad=${it.member_day_info.card_status}`
				}else{
					str = '&isCoupon=1&isCradAmount=1&isCrad=1'
				}
				uni.navigateTo({
					url: `/pages/mall/home/goods/goodsDetail?id=${it.goods_id}&activityType=${it.source === 2 ? 'homeActivity' : it.source === 3 ? 'discount' : ''}&source=${it.source}&activityId=${it.note}` + str
				})
			},
			handleGoActivity(id){
				uni.navigateTo({
					url: "/pages/mall/home/homeActivity/index?id=" + id
				})
			},
			// 商品数量
			handleChangeSum(e, it) {
				const obj = {
					cart_id: it.cart_id,
					count: e.value,
					note: it.note
				}
				mallCartUpdate(obj).then(res => {})
			},
			handleShowInput(index, pI, i, it){
				this.showData.num = it.count
				this.showData.index = index
				this.showData.pI = pI
				this.showData.i = i
				this.showData.cart_id = it.cart_id
				this.showData.note = it.note
				this.show = true
			},
			handleCommitInput(){
				if(/^[1-9]\d{0,3}$/.test(this.showData.num)){
					this.dataList[this.showData.index][this.showData.pI].goods_list[this.showData.i].count = Number(this.showData.num)
					const obj = {
						note: this.showData.note,
						cart_id: this.showData.cart_id,
						count: Number(this.showData.num)
					}
					mallCartUpdate(obj).finally(() =>{
						this.show = false
					})
				}else{
					uni.$u.toast('购买数量需为正整数');
				}
			},
			handleCheckAll(e, index, pIt, pI, bool) {
				pIt.common_check = e
				pIt.goods_list.forEach(item => {
					if (this.isAdmin) {
						if (item.goods_status === 1 && Number(item.goods_price) > 0) {
							item.check = e
						}
					} else {
						item.check = e
					}
				})
				if (this.isAdmin && !bool) {
					this.handleOpposite(index, pI)
				}
			},
			handleCheck(e, i, index, pI) {
				e.check = !e.check
				this.dataList[index][pI].common_check = this.dataList[index][pI].goods_list.every(item => item.check)
				if (this.isAdmin) {
					this.handleOpposite(index, pI)
				}
			},
			// 反选方法
			handleOpposite(i, pI) {
				this.dataList.forEach((item, index) => {
					if (index != i) { // 不同店铺反选
						item.forEach((ct, ci) =>{
							this.handleCheckAll(false, index, ct, ci, 'isOpposite')
						})
					} else { // 同个店铺不同活动反选
						item.forEach((ct, ci) =>{
							if(pI != ci){
								this.handleCheckAll(false, index, ct, ci, 'isOpposite')
							}
						})
					}
				})
			},
			// 切换管理完成
			handelIsAdmin() {
				this.isAdmin = !this.isAdmin;
				// 清空所有选中
				this.dataList.forEach((item, index) => {
					item.forEach((ct, ci) =>{
						this.handleCheckAll(false, index, ct, ci, 'isOpposite')
					})
				})
			},
			handleAll(value) {
				// 清空所有选中
				this.dataList.forEach((item, index) => {
					item.forEach((ct, ci) =>{
						this.handleCheckAll(value, index, ct, ci, 'isOpposite')
					})
				})
			},
			// 获取购物车列表
			getMallCartList() {
				uni.showLoading({
					title: '加载中'
				})
				mallCartList().then(res => {
					this.dataList = res.list
					uni.hideLoading()
				}).catch(err => {
					uni.hideLoading()
					this.$toast(err.msg)
				})
			}
		}
	}
</script>

<style>
	page {
		background-color: #f0f3f8;
	}
</style>
<style lang="scss">
	.box {
		font-size: 26rpx;

		.tip {
			padding: 0rpx 20rpx;
			position: fixed;
			left: 0;
			top: 0;
			display: flex;
			align-items: center;
			justify-content: space-between;
			width: 100%;
			height: 70rpx;
			line-height: 70rpx;
			font-size: 22rpx;
			background-color: #fff;
			z-index: 9;

			.tip_text {
				color: #fa5b07;
				flex: 1;
			}

			.tip_btn {
				font-size: 24rpx;
			}
		}

		.shop {
			margin-top: 10rpx;
			padding: 10rpx 20rpx;

			.shop_info {
				color: #333;
				font-weight: 500;
			}

			.shop_goods {
				.shop_goods_box {
					margin-top: 15rpx;
					padding: 10rpx;
					background-color: #fff;
					border-radius: 15rpx;
				}

				.shop_goods_title {
					padding-bottom: 10rpx;
					display: flex;
					font-size: 24rpx;
					border-bottom: 1rpx solid #f0f3f8;
					.shop_goods_title_name{
						view:nth-child(2){
							font-size: 20rpx;
							color: #fa5b07;
						}
					}
				}

				.shop_goods_item {
					padding: 20rpx 10rpx;
					width: 100%;
					display: flex;
					// align-items: center;

					.goods_image {
						margin-right: 22rpx;
						width: 128rpx;
						height: 128rpx;

						image {
							width: 128rpx;
							height: 128rpx;
						}
					}

					.goods_detail_info {
						display: flex;
						flex-direction: column;
						justify-content: space-between;
						flex: 1;
						.goods_detail_info_tip1{
							padding: 2rpx 15rpx;
							background-color: #fa5b07;
							color: #fff;
							font-size: 18rpx;
							border-radius: 5rpx;
							align-self: flex-start;
						}

						.name {
							font-size: 24rpx;
							color: #202122;
							.self{
								padding: 0rpx 10rpx;
								color: #fff;
								font-size: 18rpx;
								margin-right: 10rpx;
								background-color: #ff5301;
								border-radius: 10rpx;
							}
							.self1{
								padding: 0rpx 10rpx;
								color: #fff;
								font-size: 18rpx;
								margin-right: 10rpx;
								background-color: #4ebf78;
								border-radius: 10rpx;
							}
						}

						.unit {
							margin: 10rpx 0rpx;
							display: inline-block;
							padding: 0rpx 8rpx;
							background: #f1f1f1;
							border-radius: 4rpx;
							font-size: 18rpx;
							text-align: center;
							line-height: 40rpx;
							color: #808388;
						}

						.price {
							display: flex;
							justify-content: space-between;
							align-items: flex-start;
							font-size: 26rpx;

							text {
								color: #fa5b07;
							}

							/deep/ .u-number-box__plus {
								background-color: #fff !important;
							}

							/deep/ .u-number-box__minus {
								background-color: #fff !important;
							}

							.number_input {
								display: flex;
								align-items: center;
								justify-content: center;
								width: 80rpx;
								height: 45rpx;
								font-size: 24rpx;
								text-align: center;
								color: #333;
								background-color: #ebecee;
							}
						}
						.goods_detail_info_tip2{
							padding-top: 5rpx;
							display: flex;
							align-items: center;
							width: 100%;
							font-size: 22rpx;
							color: #fa5b07;
							image{
								margin-left: 5rpx;
								width: 25rpx;
								height: 25rpx;
								flex-shrink: 0;
							}
						}
						.goods_detail_info_tip3{
							color: #666666;
							font-size: 22rpx;
						}
					}
				}
			}
		}

		.total {
			padding: 0rpx 20rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
			position: fixed;
			left: 0;
			bottom: 50px;
			z-index: 999;
			width: 750rpx;
			height: 100rpx;
			background: #ffffff;
			box-sizing: border-box;
			border-bottom: 1rpx solid #f0f3f8;
			border-top: 1rpx solid #f0f3f8;

			.total_box {
				width: 10rpx;
				height: 100%;
				opacity: 0;
			}

			.result {
				display: flex;
				align-items: center;

				text:nth-child(1) {
					font-size: 20rpx;
					font-weight: 500;
					text-align: LEFT;
					color: #808388;
				}

				text:nth-child(2) {
					margin-left: 13rpx;
					margin-right: 8rpx;
					font-size: 26rpx;
					font-weight: 500;
					text-align: LEFT;
					color: #202122;
				}

				text:nth-child(3) {
					margin-right: 18rpx;
					font-size: 24rpx;
					font-weight: normal;
					text-align: LEFT;
					color: #fa5b07;
				}

				.btn {
					width: 180rpx;
					height: 60rpx;
					background: #a3a3a3;
					border-radius: 30rpx;
					font-size: 22rpx;
					font-weight: 500;
					text-align: center;
					line-height: 60rpx;
					color: #ffffff;
				}

				.active {
					background-color: #fe8512;
				}
			}
		}

		.pop {
			position: fixed;
			top: 0;
			left: 0;
			display: flex;
			align-items: center;
			justify-content: center;
			width: 100vw;
			height: 100vh;
			background-color: rgba(0, 0, 0, 0.5);
			z-index: 999;

			.pop_content {
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;
				padding: 30rpx 50rpx;
				width: 70vw;
				background-color: #fff;
				border-radius: 20rpx;
				color: #333;

				.pop_title {
					font-size: 24rpx;
				}

				.pop_input {
					margin: 20rpx 0rpx 50rpx;

					input {
						border-bottom: 1rpx solid #e9e9e9;
						height: 70rpx;
						text-align: center;
					}
				}

				.pop_btn {
					display: flex;
					align-items: center;
					justify-content: space-between;
					width: 100%;
					font-size: 22rpx;

					view {
						display: flex;
						align-items: center;
						justify-content: center;
						width: 46%;
						height: 60rpx;
						border: 1rpx solid #e9e9e9;
						border-radius: 20rpx;
					}

					view:nth-child(2) {
						background-color: #00a0ac;
						border: 1rpx solid #00a0ac;
						color: #fff;
					}
				}
			}
		}
		.pop_tip{
			position: fixed;
			bottom: calc(50px + 100rpx);
			left: 0;
			display: flex;
			align-items: flex-end;
			width: 100vw;
			height: calc(100vh - 50px + 100rpx);
			background-color: rgba(0, 0, 0, 0.5);
			z-index: 999;
			.pop_content{
				padding-bottom: 100rpx;
				width: 100%;
				background-color: #fff;
				border-radius: 20rpx 20rpx 0rpx 0rpx;
				.pop_title{
					margin-bottom: 20rpx;
					padding: 30rpx 20rpx;
					text-align: center;
					view:nth-child(1){
						font-size: 28rpx;
						font-weight: 500;
					}
					view:nth-child(2){
						font-size: 20rpx;
						color: #808388;
					}
				}
				.pop_cell{
					padding: 5rpx 40rpx 10rpx 30rpx;
					display: flex;
					align-items: center;
					justify-content: space-between;
					.left{
						margin-right: 20rpx;
						flex: 1;
					}
					.right{
						font-size: 30rpx;
						font-weight: 500;
						text{
							font-size: 22rpx;
						}
					}
				}
			}
		}
	}
</style>