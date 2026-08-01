<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<!-- 订单详情页 -->
	<view class="order-detail" :style="{'height': `calc(100vh)`}">
		<bc-title title="订单详情" :showBack="true"></bc-title>
		<!-- 订单状态 -->
		<view class="order-detail-status" style="margin-bottom: 0rpx;">
			<text class="list_status">订单状态</text>
			<text class="list_type">{{orderMsg.order_status_info}}</text>
		</view>
		<view class="order-detail-status">
			<text class="list_status">支付状态</text>
			<text class="list_type">{{orderMsg.pay_status_info}}</text>
		</view>
		<!-- 物流信息 -->
		<view class="logistics">
			<view class="top" v-if="expressData && expressData.length > 1">
				<view :class="['top_item', expressIndex === index ? 'active' : '']" v-for="(item, index) in expressData.length" :key="item" @click="expressIndex = index">
					包裹{{index + 1}}
				</view>
			</view>
			<view class="content" v-if="expressData && expressData.length > 0">
				<view class="content_top">
					<view class="text">
						{{expressData[expressIndex].express_name}} {{expressData[expressIndex].code}}
					</view>
				</view>
				<view class="content_steps" v-if="expressData[expressIndex].road.length > 0">
					<u-steps :current="0" direction="column" dot>
						<u-steps-item v-if="isShow" :title="item.context" :desc="item.time" v-for="(item, index) in expressData[expressIndex].road" :key="index"></u-steps-item>
						<u-steps-item v-if="!isShow" :title="expressData[expressIndex].road[0].context" :desc="expressData[expressIndex].road[0].time"></u-steps-item>
					</u-steps>
				</view>
				<view class="content_btn" v-if="expressData[expressIndex].road.length > 0" @click="isShow = !isShow">
					<text>{{isShow ? '收起' : '查看'}}更多物流明细</text>
				</view>
				<view class="no_tip" v-if="expressData[expressIndex].road.length <= 0">
					<u-icon name="car" size="60rpx" color="#666"></u-icon>
					<text>暂无物流信息</text>
				</view>
			</view>
			<view class="address">
				<view class="icon">
					<u-icon name="map" size="40rpx"></u-icon>
				</view>
				<view class="right">
					<view class="title">
						送至 {{orderMsg.buyer_province}}{{orderMsg.buyer_city}}{{orderMsg.buyer_district}}{{orderMsg.buyer_town}}{{orderMsg.buyer_address}}
					</view>
					<view class="text">
						{{orderMsg.buyer_name}} {{orderMsg.buyer_phone}}
					</view>
				</view>
			</view>
		</view>
		<!-- 订单信息 -->
		<view class="u-collapse-content">
			<!-- 标题 -->
			<view class="u-collapse-content-title">
				<view class="bc-fz-26 left">
					订单信息
				</view>
				<view class="bc-fz-22 right" @click="handleCheck">
					<text>{{isShowMore?'收起':'展开'}}</text>
					<u-icon name="arrow-up" size="12" v-if="isShowMore"></u-icon>
					<u-icon name="arrow-down" size="12" v-else></u-icon>
				</view>
			</view>
			<!-- 商家信息 -->
			<view class="u-collapse-content-merchant">
				<text>{{orderMsg.seller_company}}</text>
			</view>
			<!-- 商品列表 -->
			<view class="u-collapse-content-goods_list" v-if="orderProduction">
				<view class="u-collapse-content-product" v-for="(item,index) in orderProduction" :key="index" @click="handleGoDetail(item.goods_id)">
					<view class="u-collapse-content-product-image">
						<image v-if="item.goods_image" :src="handleImgUrl(item.goods_image)" mode=""></image>
						<image v-else src="/static/images/status/noimg.png" mode=""></image>
					</view>
					<view class="u-collapse-content-product-info">
						<view>
							<text class="self" v-if="item.goods_owner && item.goods_owner == 18">自营</text>
							<text class="self1" v-if="item.label_info && item.label_info.b == 1">次日达</text>
						    {{item.goods_brand ?( item.goods_brand + ' - ') : ''}}{{item.goods_name}}
						</view>
						<view class="unit" v-if="item.goods_unit">
							{{item.goods_unit + (item.goods_unit_name && item.goods_unit_name.length > 2 ? item.goods_unit_name.slice(0,item.goods_unit_name.indexOf('/')) : '') + ' x ' + (item.goods_unit_scale + item.goods_spec)}}
						</view>
						<view class="info-money-num">
							<text class="red">¥{{item.original_price}}</text>
							<text>x {{item.count}}</text>
						</view>
						<view class="info-status" v-if="item.sign_status === 0">
							<view>未签收</view>
						</view>
						<view class="info-status" v-else>
							<view style="background-color: #00a0ac;">{{item.sign_status === 1 ? '部分签收' : '全部签收'}}-已签收{{item.sign_count}}件</view>
						</view>
					</view>
				</view>
			</view>
			<!-- 储值卡信息 -->
			<view class="u-collapse-content-goods_list" v-if="orderMsg.order_service_list && orderMsg.order_service_list.length > 0">
				<view v-if="!orderMsg.order_service_list[0].card_list">
					<view class="item2" v-for="(item,index) in orderMsg.order_service_list" :key="index">
						<view class="top">
							<view class="name bc-line-2">
								{{item.recharge_config.name}}
							</view>
							<view class="price">
								<text>￥</text>
								<text>{{item.recharge_config.sale_price}}</text>
							</view>
						</view>
						<view class="bottom">
							<view class="bottom_top">
								<view class="tip" @click="handleClickCard(index)">
									<text class="bc-line-2">优惠券与储值卡</text>
									<u-icon :class="[Index === index ? 'rotate' : 'no_rotate']" name="arrow-right" color="#888" size="28rpx"></u-icon>
								</view>
							</view>
							<view class="bottom_content" :style="{height: Index === index ? 'auto' : '0'}">
								
								<view class="card" @click="handleCard(it.id)" v-for="it in item.recharge_config.value_card" :key="it.id">
									<view class="info">
										<view class="name bc-line-1">
											<view class="text">
												{{it.name}}
											</view>
											<view class="price bc-line-1">
												<text style="font-size: 20rpx;">￥</text>{{it.value_price}}
											</view>
										</view>
										<view class="phone">
											有效期：长期有效<!-- {{it.expire_at}}到期 -->
										</view>
									</view>
								</view>
								<view class="card" style="background-color: #ef2a44;" v-if="Number(item.recharge_config.coupon_amount) > 0">
									<view class="info">
										<view class="name bc-line-1">
											<view class="text">
												冬储抵扣券
											</view>
											<view class="price bc-line-1">
												<text style="font-size: 20rpx;">￥</text>{{item.recharge_config.coupon_amount}}
											</view>
										</view>
										<view class="phone">
											有效期：{{item.recharge_config.coupon_amount_e_time}}到期
										</view>
									</view>
								</view>
								<view class="coupon" @click="handleCoupon(it.id)" v-for="it in item.recharge_config.coupon" :key="it.id">
									<view class="name">
										<view class="price" v-if="it.coupon_type === 1">
											<text style="font-size: 30rpx;">￥</text>{{it.coupon_amount}}
										</view>
										<view class="price" v-else-if="it.coupon_type === 2">
											<text style="font-size: 30rpx;"></text>{{it.coupon_discount}}%
										</view>
										<view class="price" v-else-if="it.coupon_type === 3">
											<text style="font-size: 30rpx;">￥</text>{{it.coupon_amount}}
										</view>
										<view class="price" v-else-if="it.coupon_type === 4">
											<text style="font-size: 30rpx;">￥</text>{{it.coupon_amount}}
										</view>
										<view class="tip" v-if="it.coupon_type === 4">
											每满{{it.coupon_limit_amount}}元可用
										</view>
										<view class="tip" v-if="it.coupon_limit_amount > 0 && it.coupon_type !== 4">
											满{{it.coupon_limit_amount}}元可用
										</view>
										<view class="tip" v-if="it.coupon_max_amount > 0">
											最高可优惠{{it.coupon_max_amount}}元
										</view>
									</view>
									<view class="phone">
										<view class="text">
											<view class="bc-line-1">
												{{it.name}}
											</view>
											<view class="">
												{{it.coupon_end_time}}过期
											</view>
										</view>
									</view>
								</view>
							</view>
						</view>
					</view>
				</view>
				<view v-else>
					<view class="cardInfo" @click="handleCard(orderMsg.order_service_list[0].card_info.id)">
						<view class="info">
							<view class="name bc-line-1">
								<view class="text">
									{{orderMsg.order_service_list[0].card_info.name}}
								</view>
								<view class="price bc-line-1">
									<text style="font-size: 20rpx;">￥</text>{{orderMsg.order_price}}
								</view>
							</view>
							<view class="phone">
								有效期：长期有效<!-- {{it.expire_at}}到期 -->
							</view>
						</view>
					</view>
				</view>
			</view>
			<!-- 商品计件 -->
			<view class="u-collapse-content-goods_total">
				<view class="num">
					<text>订单金额：</text>
					<text style="display: inline-block;min-width: 40rpx;">¥{{orderMsg.original_price}}</text>
				</view>
				<view class="num" v-if="orderMsg.relation_user_coupon_amount && orderMsg.relation_user_coupon_amount > 0">
					<text>优惠券抵扣：</text>
					<text style="display: inline-block;min-width: 40rpx;">-¥{{orderMsg.relation_user_coupon_amount}}</text>
				</view>
				<view class="num" v-if="orderMsg.relation_user_coupon2_amount && orderMsg.relation_user_coupon2_amount > 0">
					<text>叠加券抵扣：</text>
					<text style="display: inline-block;min-width: 40rpx;">-¥{{orderMsg.relation_user_coupon2_amount}}</text>
				</view>
				<view class="num" v-if="Number(orderMsg.full_reduction_amount) > 0">
					<text>满减优惠：</text>
					<text style="display: inline-block;min-width: 40rpx;">-¥{{orderMsg.full_reduction_amount}}</text>
				</view>
				<view class="num" v-if="orderMsg.coupon_amount">
					<text>冬储金抵扣：</text>
					<text style="display: inline-block;min-width: 40rpx;">-¥{{orderMsg.coupon_amount}}</text>
				</view>
				<view class="num" v-if="orderMsg.card" style="align-items: flex-start;">
					<text>储值卡抵扣：</text>
					<view class="">
						<view style="color: #fa5b07;font-weight: bold;"> -¥{{orderMsg.card}}</view>
						<view style="font-size: 26rpx;color: #666;">(本金抵扣 {{orderMsg.card_info.used_principal}}元,优惠抵扣 {{orderMsg.card_info.used_bonus}}元)</view>
					</view>
				</view>
				<view class="num">
					<text></text>
					<text style="display: inline-block;min-width: 40rpx;color: #333;flex: ;">
						已优惠 <text style="color: #fa5b07;margin: 0rpx 20rpx 0rpx 10rpx;">¥{{orderMsg.discount_amount}}</text> 
						合计: <text style="color: #fa5b07;margin: 0rpx 0rpx 0rpx 10rpx;"> ¥{{orderMsg.order_price}}</text>
					</text>
				</view>
			</view>
			<view class="u-collapse-content-goods_info" v-show="isShowMore">
				<view class="goods_info_item">
					<text class="goods_key">订单编号：</text>
					<text class="goods_value" @click.stop="copyText(orderMsg.order_no)">
					    {{orderMsg.order_no}}
						<text class="copy">复制</text>
					</text>
				</view>
			    <view class="goods_info_item">
					<text class="goods_key">配送方式：</text>
					<text class="goods_value">{{orderMsg.delivery_type === 4 ? '经销商配送' : ''}}</text>
				</view>
				<view class="goods_info_item">
					<text class="goods_key">创建时间：</text>
					<text class="goods_value">{{orderMsg.c_time}}</text>
				</view>
				<view class="goods_info_item">
					<text class="goods_key">下单时间：</text>
					<text class="goods_value">{{orderMsg.c_time}}</text>
				</view>
				<view class="goods_info_item">
					<text class="goods_key">支付方式：</text>
					<text class="goods_value">{{orderMsg.payment_method_info}}</text>
				</view>
				<view class="goods_info_item">
					<text class="goods_key">订单备注：</text>
					<text class="goods_value">{{orderMsg.buyer_note}}</text>
				</view>
				<view class="goods_info_item" v-if="orderMsg.refund_apply_list && orderMsg.refund_apply_list.length > 0">
					<text class="goods_key">退款状态：</text>
					<text class="goods_value">{{orderMsg.refund_apply_list[0].refund_status_info}}</text>
				</view>
				<view class="goods_info_item" v-if="orderMsg.refund_apply_list && orderMsg.refund_apply_list.length > 0">
					<text class="goods_key">退款金额：</text>
					<text class="goods_value">{{orderMsg.refund_apply_list[0].refund_amount}}元</text>
				</view>
				<view class="goods_info_item" v-if="orderMsg.refund_apply_list && orderMsg.refund_apply_list.length > 0">
					<text class="goods_key">退款类型：</text>
					<text class="goods_value">{{orderMsg.refund_apply_list[0].refund_type_info}}</text>
				</view>
				<view class="goods_info_item" v-if="orderMsg.refund_apply_list && orderMsg.refund_apply_list.length > 0">
					<text class="goods_key">退款原因：</text>
					<text class="goods_value">{{orderMsg.refund_apply_list[0].refund_note}}</text>
				</view>
			</view>
		</view>

		<!-- 拨打电话 -->
		<view class="order-detail-phone">
			<view class="order-detail-phone-button1" v-if="orderMsg.pay_status === 1" @click="handleApplyRefund">
				<text style="font-size: 28rpx;">申请退款</text>
			</view>
			<view class="order-detail-phone-button">
				<span class="phone_icon iconfont bc-dianhua"></span>
				<text @click.stop="call" style="font-size: 28rpx;">联系客服</text>
			</view>
		</view>

		<!-- 物流信息-待发货 -->
		<!-- <view class="order-detail-logistics_info">
			<view class="order-detail-logistics_info-address">
				<view class="logistics_info-address-item">
					<view class="address_key">收货地址：</view>
					<view class="address_value">
						<view>{{orderMsg.buyer_name}}（{{orderMsg.buyer_phone}}）</view>
						<view>{{orderMsg.buyer_province + orderMsg.buyer_city + orderMsg.buyer_district + orderMsg.buyer_address}}</view>
					</view>
				</view>
				<view class="logistics_info-address-item">
					<view class="address_key">物流方式：</view>
					<view class="address_value">
						<view>{{orderMsg.delivery_type === 4 ? '经销商配送' : ''}}</view>
					</view>
				</view>
			</view>
		</view> -->

		<!-- 总计-待支付 -->
		<view class="order-detail-list_pay" :style="{'padding-bottom':safeAreaBottom + 'rpx'}">
			<view class="order-detail-list_pay-content">
				<view class="order-detail-list_pay-num" v-if="(orderMsg.payment_method == 1 && orderMsg.order_status === 0) || (orderMsg.payment_method == 2 && orderMsg.pay_status === 0)">
					<text>应付：</text>
					<text class="money">¥{{orderMsg.order_price}}</text>
				</view>
				<view class="order-detail-list_pay-num" v-else></view>
				<view class="order-detail-list_pay-button">
					<text style="background-color: #fa5b07;margin-right: 15rpx;" @click.stop="orderReceive" v-if="orderMsg.order_status === 2">确认收货</text>
					<text style="background-color: red;margin-right: 15rpx;" @click.stop="_cancelOrder" v-if="orderMsg.order_status === 0">取消订单</text>
					<text style="background-color: #6fcb28;" @click.stop="toPay" v-if="(orderMsg.payment_method == 1 && orderMsg.order_status === 0) || (orderMsg.payment_method == 2 && orderMsg.pay_status === 0)">去支付</text>
				</view>
			</view>
		</view>
		<!-- 代发货 -->
		<!-- <view class="order-detail-list_pay" :style="{'padding-bottom':safeAreaBottom + 'rpx'}" v-if="orderMsg.order_status === 2">
			<view class="order-detail-list_pay-content">
				<view class="order-detail-list_pay-num">
					
				</view>
				<view class="order-detail-list_pay-button">
					<text class="cancel" @click.stop="orderReceive">确认收货</text>
				</view>
			</view>
		</view> -->
		<bc-pay :showPayType.sync="showPayType" :orderPrice="orderMsg.order_price" :orderNo="orderMsg.order_no" :orderId="order_code" @paySuccess="paySuccess" @payCancel="payCancel"></bc-pay>
		
		<view class="pops" v-show="showRefund">
			<view class="refund_pop">
				<view class="title">
					申请退款<text style="color: #fa5b07;">(¥{{orderMsg.original_price}})</text>
				</view>
				<view style="max-height: 70vh;overflow-y: scroll;">
					<view class="price">
						<view class="text">
							退款类型：
						</view>
						<u-radio-group placement="column" v-model="refundData.refundType" activeColor="#00c250" @change="typeChange">
							<u-radio style="margin-bottom: 20rpx;" shape="circle" label="整单退款" :name="1"></u-radio>
							<u-radio style="margin-bottom: 20rpx;" shape="circle" label="部分退款" :name="2"></u-radio>
							<u-radio shape="circle" label="退货退款" :name="4"></u-radio>
						</u-radio-group>
					</view>
					<view class="text" v-if="refundData.refundType === 4">
						退款商品：
					</view>
					<view class="refund_goods" v-if="refundData.refundType === 4">
						<checkbox-group @change="checkboxChange">
							<view class="refund_goods_item" v-for="(item, index) in refundGoods" :key="item.goods_id">
								<view class="img">
									<image v-if="item.goods_image" :src="handleImgUrl(item.goods_image)" mode=""></image>
									<image v-else src="/static/images/status/noimg.png" mode=""></image>
								</view>
								<view class="info">
									<view class="name bc-line-2">
										{{item.goods_name}}
									</view>
									<view class="num">
										<u-number-box bgColor="#e1e5ec" inputWidth="120rpx" integer v-model="item.goods_count" :max="orderProduction[index].count * orderProduction[index].goods_unit_scale" @change="numberChange"></u-number-box>
									    <text>{{item.goods_spec.split("/")[0]}}</text>
									</view>
								</view>
								<view class="checked">
									<checkbox :name="item.goods_id" :value="item.goods_id">
									</checkbox>
								</view>
							</view>
						</checkbox-group>
					</view>
					<view class="price">
						<view class="text">
							储&ensp;值&ensp;卡：
						</view>
						<input disabled type="number" v-model="orderMsg.card" />
					</view>
					<view class="price">
						<view class="text">
							冬&ensp;储&ensp;金：
						</view>
						<input disabled type="number" v-model="orderMsg.coupon_amount" />
					</view>
					<view class="price" v-if="orderMsg.relation_coupon && orderMsg.relation_coupon.coupon_amount">
						<view class="text">
							优&ensp;惠&ensp;券：
						</view>
						<input disabled type="number" v-model="orderMsg.relation_coupon.coupon_amount" />
					</view>
					<view class="price" v-if="orderMsg.relation_coupon2 && orderMsg.relation_coupon2.coupon_amount">
						<view class="text">
							叠&ensp;加&ensp;券：
						</view>
						<input disabled type="number" v-model="orderMsg.relation_coupon2.coupon_amount" />
					</view>
					<view class="price">
						<view class="text">
							实&emsp;&emsp;付：
						</view>
						<input disabled type="number" v-model="orderMsg.order_price" />
					</view>
					<view class="price">
						<view class="text">
							退款金额：
						</view>
						<input @blur="handleBlur" :disabled="refundData.refundType !== 2" type="number" v-model="refundData.refundPrice" />
					</view>
					<view class="price">
						<view class="text">
							退款原因：
						</view>
						<textarea type="text" placeholder="退款原因(最多输入50个字)" :auto-height="true" maxlength="50" v-model="refundData.refundNote"/>
					</view>
				</view>
				<view class="btn">
					<view class="" @click="showRefund = false">
						暂不申请
					</view>
					<view class="" style="border: none;background-color: #fa675c;color: #fff;" @click="handleCommitRefund">
						确认申请
					</view>
				</view>
			</view>
		</view>
		<bc-permission-tip :show="showTip" title="拨打电话权限申请说明" content="我们将获取系统拨打电话功能,用于与客户电话沟通交流"></bc-permission-tip>
	</view>
</template>

<script>
	import { requestAndroidPermission, gotoAppPermissionSetting } from '@/util/permission.js'
	import {
		mallOrderDetail,
		mallOrderCancel,
		mallOrderReceive,
		mallOrderRefundApply,
		mallReturnOrderCompute,
		expressOrderList
	} from "@/api/mall.js"

	export default {
		data() {
			return {
				// 是否收起折叠板
				isShowMore: true,
				// 订单编号
				order_code: "",
				// 订单信息
				orderMsg: {},
				// 产品信息
				orderProduction: [],
				// 订单地址
				orderAddress: {},
				// 自营物流信息
				order_self: [],
				// 第三方物流信息
				express: [],
				// 第三方物流收货人地址
				third_order_address: {},
				// 第三方物流追踪信息
				third_track: [],
				goodsNum:0,
				showPayType: false,
				Timer4: null,
				orderData: {},
				showRefund: false,
				refundData: {
					refundNote: '',
					refundPrice: 0,
					refundType: 1
				},
				refundGoods: [],
				goodsIdList: [],
				Index: '',
				newPayType: '0', // 0通联 1网商
				expressData: [],
				expressIndex: 0,
				isShow: false,
				showTip: false
			}
		},
		onLoad(options) {
			if(options?.order_id){
				this.order_code = options.order_id
				this._getOrderDetail(options.order_id)
			}
		},
		onUnload() {
			uni.hideLoading()
		},
		methods: {
			paySuccess(){
				this._getOrderDetail(this.order_code)
				var pages = getCurrentPages();
				var prevPage = pages[pages.length - 2];
				if(prevPage && prevPage.$vm && prevPage.$vm.sendOrderUpdate){
					prevPage.$vm.sendOrderUpdate();
				}
   			},
   			payCancel(){
 				console.log('已取消支付');
   			},
			handleBlur(){
				let value = this.refundData.refundPrice;
				if (value) {
				    // 如果是小数，去除多余的零；如果是整数，直接取整
				    value = parseFloat(value).toFixed(2); // 转换为浮点数并保留两位小数
				    if (value.endsWith(".00")) {
				      value = parseInt(value, 10); // 转换为整数
				    }
				}
				this.refundData.refundPrice = value;
			},
			handleApplyRefund(){
				if(this.orderMsg.refund_apply_list.length > 0){
					uni.$u.toast('已有退款申请记录，如需继续退款，请联系客服')
					return
				}
				this.showRefund = true
				this.refundData.refundType = 1
				this.refundData.refundPrice = Number(this.orderMsg.order_price) + Number(this.orderMsg.card)
				this.refundGoods = JSON.parse(JSON.stringify(this.orderProduction))
				this.refundGoods.forEach((item) => item.goods_count = item.count * item.goods_unit_scale)
			},
			handleCommitRefund(){
				if(this.refundData.refundPrice === ''){
					uni.$u.toast('请填写退款金额')
					return
				}
				if(this.refundData.refundType === 4 && this.goodsIdList.length <= 0){
					uni.$u.toast('请选择要退货商品');
					return
				}
				if(this.refundData.refundPrice <= 0){
					uni.$u.toast('退款金额需大于0')
					return
				}
				if(this.refundData.refundType === 2 && this.refundData.refundPrice > (Number(this.orderMsg.order_price) + Number(this.orderMsg.card))){
					uni.$u.toast('退款金额不能超过实付金额');
					return
				}
				let arr = []
				if(this.refundData.refundType === 4){
					arr = this.refundGoods
						.filter(item => this.goodsIdList.includes(item.goods_id))
						.map(item => ({
							goods_id: item.goods_id,
							goods_count: item.goods_count
						}));
				}
				uni.showLoading({
					title: '申请中'
				});
				mallOrderRefundApply({
					order_id: this.orderMsg.order_id,
					refund_type: this.refundData.refundType,
					refund_amount: this.refundData.refundPrice,
					refund_reason: this.refundData.refundNote,
					refund_goods_list: arr
				}).then(res => {
					this.showRefund = false
					uni.$u.toast('已提交申请')
					this._getOrderDetail(this.order_code)
				}).catch(err => {
					uni.$u.toast(err.msg)
				}).finally(() =>{
					uni.hideLoading()
				})
			},
			checkboxChange(item) {
				this.goodsIdList = item.detail.value
				this.handleReturnPriceCompute()
			},
			numberChange(){
				clearTimeout(this.Timer4)
				this.Timer4 = setTimeout(() =>{
					this.$nextTick(() =>{
						this.handleReturnPriceCompute()
					})
				},300)
			},
			typeChange(e){
				if(e === 1){
					this.refundData.refundPrice = Number(this.orderMsg.order_price) + Number(this.orderMsg.card)
				}else if(e === 2){
					this.refundData.refundPrice = ''
				}else{
					this.refundData.refundPrice = 0
				}
				this.goodsIdList = []
			},
			handleReturnPriceCompute(){
				const arr1 = this.refundGoods
					.filter(item => this.goodsIdList.includes(item.goods_id))
					.map(item => ({
						goods_id: item.goods_id,
						goods_count: item.goods_count
					}));
				
				mallReturnOrderCompute({
					order_id: this.orderMsg.order_id,
					goods_list: arr1
				}).then(res => {
					this.refundData.refundPrice = res.data
				}).catch(err => {
					uni.$u.toast(err.msg)
				})
			},
			handleCheck(){
				this.isShowMore = !this.isShowMore
			},
			handleGoDetail(id){
				uni.navigateTo({
					url: "/pages/mall/home/goods/goodsDetail?id=" + id
				})
			},
			_getOrderDetail(id) {
				mallOrderDetail({
					order_id: id
				}).then(res => {
					this.orderMsg = res
					this.orderProduction = res.order_goods_list;
					this.orderProduction.forEach(item =>{
						this.goodsNum += Number(item.count)
					})
					this.handleGetLogistics()
				}).catch(err => {
					uni.$u.toast(err.msg)
				})
			},
			copyText(text) {
				this.$copyText(text).then(res => {
					uni.$u.toast("复制成功")
				})
			},
			call() {
				if(!this.orderMsg.seller){
					uni.$u.toast('找不到该客户号码');
					return
				}
				// 判断是否为安卓移动端
				//#ifdef APP-PLUS
				const systemInfo = uni.getSystemInfoSync();
				if(systemInfo.platform === 'android'){
					this.showTip = true
					requestAndroidPermission('phone').then(res =>{
						if(res.data === 1){ //已有权限
							uni.makePhoneCall({
								phoneNumber: this.orderMsg.seller
							})
						}
					}).catch(err =>{
						uni.$u.toast(err.data);
					}).finally(() =>{
						this.showTip = false
					})
				}else{
					uni.makePhoneCall({
						phoneNumber: this.orderMsg.seller
					})
				}
				//#endif
				
				//#ifdef H5
				uni.makePhoneCall({
					phoneNumber: this.orderMsg.seller
				})
				//#endif
			},
			toPay() {
				this.showPayType = true
			},
			_cancelOrder() {
				uni.showModal({
					title: '提示',
					content: '确定要取消订单吗',
					success: (res) => {
						if (res.confirm) {
							mallOrderCancel({
								order_id: this.order_code,
								cancel_reason: ""
							}).then(res => {
								uni.$u.toast('取消成功')
								setTimeout(() =>{
									uni.navigateBack()
									var pages = getCurrentPages();
									var prevPage = pages[pages.length - 2];
									if(prevPage && prevPage.$vm && prevPage.$vm.sendOrderUpdate){
										prevPage.$vm.sendOrderUpdate();
									}
								},300)
							}).catch(err => {
								uni.$u.toast(err.msg)
							})
						}
					}
				});
			},
			orderReceive(){
				uni.showModal({
					title: '提示',
					content: '是否确认收货',
					success: (res) => {
						if (res.confirm) {
							mallOrderReceive({
								order_id: this.order_code,
							}).then(res => {
								uni.$u.toast('确认收货成功')
								this._getOrderDetail(this.order_code)
							}).catch(err => {
								uni.$u.toast(err.msg)
							})
						}
					}
				});
			},
			handleGetLogistics(){
				expressOrderList({
					page: 1,
					size: 100,
					order_no: this.orderMsg.order_no,
					order_code: "",
					offline_order_code: "",
				}).then(res => {
					if(res.list && res.list.length > 0){
						this.expressData = res.list
					}else{
						this.expressData = []
					}
				}).catch(err => {
					uni.$u.toast(err.msg)
				})
			},
			handleClickCard(index){
				if(index === this.Index){
					this.Index = ''
				}else{
					this.Index = index
				}
			},
			handleCoupon(id){
				uni.navigateTo({
					url: "/pages/mall/home/coupon/couponDetail?id=" + id + '&type=1'
				})
			},
			handleCard(id){
				uni.navigateTo({
					url: "/pages/mall/my/money/cardDetail?id=" + id + '&type=1'
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.pop{
		padding: 40rpx 20rpx 20rpx;
		display: flex;
		font-size: 26rpx;
		.top{
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: space-around;
			width: 33%;
			font-size: 24rpx;
			image{
				padding: 10rpx;
				width: 80rpx;
				height: 80rpx;
			}
		}
	}
	
	.pop_btn{
		margin: 20rpx 0rpx 30rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 24rpx;
		view{
			padding: 6rpx 30rpx;
			border-radius: 30rpx;
			font-size: 24rpx;
			background-color: #07c160;
			color: #fff;
		}
	}
	
	.pops {
		position: fixed;
		left: 0;
		top: 0;
		width: 100%;
		height: 100%;
		background-color: rgba(0, 0, 0, 0.6);
		z-index: 10076;
		.main_box {
			padding: 50rpx 40rpx 20rpx;
			box-sizing: border-box;
			position: fixed;
			left: 50%;
			top: 50%;
			transform: translate(-50%, -50%);
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			width: 75%;
			background-color: #fff;
			border-radius: 50rpx;
			.tip{
				font-size: 26rpx;
			}
			.title{
				margin-bottom: 5rpx;
				font-size: 26rpx;
				font-weight: 700;
				text-align: center;
			}
			.pay_url{
				margin: 30rpx 0rpx;
				padding: 20rpx 15rpx;
				width: 100%;
				font-size: 26rpx;
				border-radius: 10rpx;
				background-color: #edf2fa;
				word-wrap: break-word;
				text:nth-child(2){
					margin-left: 10rpx;
					display: inline-block;
					color: #6fcb28;
				}
			}
			.main_box_close{
 				padding: 10rpx;
 				position: absolute;
 				left: 50%;
 				bottom: -100rpx;
 				transform: translate(-50%,0);
 				border-radius: 50%;
 				border: 1rpx solid #fff;
 			}
		}
		.refund_pop{
			padding: 30rpx;
			position: absolute;
			left: 50%;
			top: 50%;
			transform: translate(-50%, -50%);
			width: 85%;
			background-color: #fff;
			font-size: 25rpx;
			border-radius: 10rpx;
			.title{
				margin-bottom: 20rpx;
				width: 100%;
				font-size: 30rpx;
				text-align: center;
			}
			.price{
				padding: 10rpx 0rpx;
				display: flex;
				text{
					flex: 1;
					color: #FA5B07;
					font-size: 28rpx;
				}
				textarea{
					padding: 2rpx 0rpx 10rpx;
					flex: 1;
					font-size: 24rpx;
					border-bottom: 1rpx solid #e8e8e8;
				}
				input{
					border-bottom: 1rpx solid #e8e8e8;
					flex: 1;
				}
				
				::v-deep .uni-input-input:disabled{
					background-color: #e8e8e8;
					border-color: #e8e8e8;
					color: #666;
				}
			}
			.tip{
				display: flex;
				align-items: center;
				color: red;
				font-size: 22rpx;
				text{
					margin-left: 10rpx;
				}
			}
			.btn{
				display: flex;
				align-items: center;
				view{
					margin: 0rpx 10rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					margin-top: 50rpx;
					width: 50%;
					height: 70rpx;
					border: 1rpx solid #e8e8e8;
				}
			}
			.refund_goods{
				margin: 10rpx 0rpx;
				padding: 10rpx 10rpx 0rpx;
				width: 100%;
				max-height: 50vh;
				overflow-y: scroll;
				background-color: #f3f4f6;
				.refund_goods_item{
					margin-bottom: 10rpx;
					display: flex;
					align-items: center;
					.img{
						image{
							width: 120rpx;
							height: 120rpx;
						}
					}
					.info{
						margin: 0rpx 10rpx;
						flex: 1;
						.name{
							font-size: 24rpx;
						}
						.num{
							display: flex;
							align-items: center;
							text{
								margin-left: 10rpx;
								font-size: 22rpx;
							}
						}
					}
				}
				
			}
		}
	}
	.order-detail {
		width: 100%;
		height: 100%;
		background-color: #f3f4f6;
		padding-bottom: 180rpx;
		overflow-y: scroll;

		.order-detail-status {
			border-top: 2rpx solid #f3f4f6;
			height: 88rpx;
			line-height: 88rpx;
			padding: 0 20rpx;
			display: flex;
			justify-content: space-between;
			background-color: #fff;
			margin-bottom: 15rpx;

			.list_status {
				font-size: 26rpx;
				font-weight: 500;
				font-family: PingFang SC, PingFang SC-Medium;
			}

			.list_type {
				font-size: 26rpx;
				color: #56BD48;
			}
		}
	}

    .logistics{
		margin-bottom: 15rpx;
		padding: 20rpx;
		background-color: #fff;
		font-size: 24rpx;
		.top{
			margin-bottom: 20rpx;
			padding: 0rpx 0rpx 20rpx 0rpx;
			display: flex;
			width: 100%;
			overflow-x: scroll;
			border-bottom: 1rpx solid #f7f7f7;
			.top_item{
				margin-right: 40rpx;
				flex-shrink: 0;
			}
			.active{
				color: #6cd12d;
			}
		}
		.content{
			margin-bottom: 20rpx;
			border-bottom: 1rpx solid #f7f7f7;
			.content_top{
				margin: 0rpx 0rpx 20rpx;
				display: flex;
				align-items: center;
				.icon{
					image{
						width: 30rpx;
						height: 30rpx;
					}
				}
				.text{
					margin: 0rpx 20rpx 0rpx 10rpx;
					font-size: 22rpx;
					color: #666;
					flex: 1;
				}
				.btn{
					font-size: 23rpx;
					color: #666;
					text:nth-child(2){
						margin: 0rpx 5rpx;
						font-size: 18rpx;
					}
				}
			}
			.content_steps{
				padding: 0rpx 10rpx;
			}
			.content_btn{
				padding: 0rpx 0rpx 10rpx 10rpx;
				color: #666;
				text{
					padding-left: 20px;
					font-size: 20rpx;
				}
			}
			.no_tip{
				padding: 50rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;
				font-size: 22rpx;
				color: #666;
			}
		}
		.address{
			display: flex;
			.icon{
				margin-right: 15rpx;
				padding-top: 5rpx;
			}
			.right{
				.title{
					font-size: 24rpx;
					color: #333;
					font-weight: 500;
				}
				.text{
					font-size: 24rpx;
					color: #666;
				}
			}
		}
	}

	.u-collapse-content {
		font-size: 26rpx;
	}

	.u-collapse-content-title {
		display: flex;
		justify-content: space-between;
		background-color: #fff;
		padding: 0 20rpx;
		border-bottom: 1px solid #f3f4f6;
		height: 80rpx;
		align-items: center;

		.left {
			color: #202122;
			font-weight: 500;
		}

		.right {
			color: #505255;
			font-weight: 400;
			display: flex;
			align-items: center;
		}
	}

	.u-collapse-content-merchant {
		padding-left: 32rpx;
		padding-top: 16rpx;
		background-color: #fff;
        border-radius: 8rpx;
		image {
			width: 32rpx;
			height: 32rpx;
			margin-right: 12rpx;
			margin-top: 4rpx;
			vertical-align: text-top;
			border-radius: 8rpx;
		}

		text {
			color: #202122;
			font-size: 26rpx;
		}
	}

	.u-collapse-content-goods_list {
		padding: 10rpx 32rpx;
		border-bottom: 2rpx solid #f3f4f6;
		padding-left: 32rpx;
		background-color: #fff;

		.u-collapse-content-product {
			width: 100%;
			display: flex;

			.u-collapse-content-product-image {
				width: 130rpx;
				padding-top: 24rpx;

				image {
					width: 120rpx;
					height: 120rpx;
				}
			}

			.u-collapse-content-product-info {
				width: calc(100% - 130rpx);
				padding: 10rpx 0rpx 10rpx 10rpx;
				color: #202122;
				font-size: 26rpx;
				border-bottom: 2rpx solid #f3f4f6;
				
				.self{
					padding: 0rpx 10rpx;
					color: #fff;
					font-size: 20rpx;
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

				.product-specification {
					display: flex;
					margin-top: 4rpx;
					margin-bottom: 16rpx;

					text {
						border-radius: 4rpx;
						padding: 4rpx 12rpx;
						font-size: 24rpx;
						background-color: #f3f4f6;
						margin-right: 8rpx;
					}

				}

				.info-money-num {
					display: flex;
					justify-content: space-between;

					.red {
						color: #FA5B07;
						font-weight: 400;
					}
				}
				.info-status{
					display: flex;
					align-items: center;
					font-size: 20rpx;
					view{
						margin-right: 15rpx;
						padding: 2rpx 15rpx;
						color: #fff;
						border-radius: 10rpx;
					}
					view:nth-child(1){
						background-color: #f85f69;
					}
				}
				.unit{
					display: inline-block;
					padding: 2rpx 10rpx;
					font-size: 22rpx;
					background-color: #f3f4f6;
					color: #666;
				}
			}
		}

		.u-collapse-content-product:last-child {

			.u-collapse-content-product-info {
				border-bottom: none;
			}
		}
		
		.item2{
			margin-bottom: 20rpx;
			padding: 20rpx;
			width: 100%;
			font-size: 26rpx;
			background-color: #f0f3f8;
			border-radius: 15rpx;
			.top{
				padding-bottom: 15rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				border-bottom: 1rpx dashed #ececec;
				.name{
					margin-right: 10rpx;
					flex: 1;
				}
				.price{
					color: #ed5b3d;
					text:nth-child(1){
						font-size: 20rpx;
					}
					text:nth-child(2){
						font-size: 40rpx;
					}
				}
			}
			.bottom{
				padding-top: 10rpx;
				.bottom_top{
					display: flex;
					align-items: center;
					justify-content: space-between;
					.tip{
						margin-right: 10rpx;
						display: flex;
						align-items: center;
						font-size: 20rpx;
						color: #888888;
						flex: 1;
					}
					.btn{
						padding: 4rpx 20rpx;
						font-size: 24rpx;
						background-color: #fc6e18;
						color: #fff;
						border-radius: 20rpx;
					}
					.rotate {
					    transform: rotate(90deg);
					    transition: transform 0.1s;
					}
					.no_rotate {
					    transform: rotate(0deg);
					    transition: transform 0.1s;
					}
				}
				.bottom_content{
					height: 0rpx;
					overflow: hidden;
					.coupon{
						padding: 10rpx 0rpx;
						margin-top: 10rpx;
						display: flex;
						align-items: center;
						width: 100%;
						font-size: 20rpx;
						border: 1rpx solid #ef2a44;
						border-radius: 20rpx;
						background-color: #fffbfa;
						
						.name {
							padding: 0rpx 30rpx 0rpx 20rpx;
							color: #ef2a44;
							border-right: 1rpx dashed #ef2a44;
							text-align: center;
							width: 37%;
						
							.price {
								font-size: 26rpx;
							}
						
							.tip {
								font-size: 18rpx;
							}
						}
						
						.phone {
							padding: 0rpx 0rpx 0rpx 30rpx;
							display: flex;
							align-items: center;
							justify-content: space-between;
							flex: 1;
						
							.text {
								flex: 1;
						
								view:nth-child(1) {
									margin-bottom: 10rpx;
									color: #ef2a44;
									font-size: 22rpx;
								}
								view:nth-child(2) {
									font-size: 18rpx;
								}
							}
						}
					}
					.card{
						position: relative;
						padding: 15rpx 35rpx;
						margin-top: 10rpx;
						background-color: #fdbf52;
						background-size: 100% 100%;
						border-radius: 15rpx;
						color: #fff;
						overflow: hidden;
						.info{
							width: 100%;
							.name{
								display: flex;
								align-items: center;
								justify-content: space-between;
								text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
								font-size: 28rpx;
							}
							.phone {
								font-size: 20rpx;
								color: rgba(255, 255, 255, .7);
							}
						}
					}
					.card::before{
						content: '';
						position: absolute;
						left: -30rpx;
						top: -80rpx;
						width: 150rpx;
						height: 150rpx;
						border-radius: 50%;
						background-color: rgba(255, 255, 255, .3);
					}
					.card::after{
						content: '';
						position: absolute;
						right: -30rpx;
						bottom: -50rpx;
						width: 150rpx;
						height: 150rpx;
						border-radius: 50%;
						background-color: rgba(255, 255, 255, .3);
					}
				}
			}
		}
		.cardInfo{
			position: relative;
			padding: 15rpx 35rpx;
			margin-top: 10rpx;
			background-color: #fdbf52;
			background-size: 100% 100%;
			border-radius: 15rpx;
			color: #fff;
			overflow: hidden;
			.info{
				width: 100%;
				.name{
					display: flex;
					align-items: center;
					justify-content: space-between;
					text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
					font-size: 28rpx;
				}
				.phone {
					font-size: 20rpx;
					color: rgba(255, 255, 255, .7);
				}
			}
		}
	}

	.u-collapse-content-goods_total {
		width: 100%;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		color: #333;
		font-size: 25rpx;
		background-color: #fff;

		.num {
			padding: 10rpx 30rpx 5rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;
			box-sizing: border-box;
			text-align: right;

			text:nth-child(2) {
				color: #FA5B07;
				font-weight: bold;
			}
		}
	}

	.u-collapse-content-goods_freight {
		display: flex;
		justify-content: flex-end;
		padding-right: 56rpx;
		padding-bottom: 16rpx;
		background-color: #fff;
		color: #808388;
		font-size: 26rpx;

		text {
			color: #FA5B07;
			font-weight: bold;
		}
	}

	.u-collapse-content-goods_info,
	.u-collapse-content-goods_info_pay {
		padding: 20rpx 30rpx 24rpx 32rpx;
		font-size: 24rpx;
		background-color: #fff;

		.goods_info_item {
			display: flex;
			margin-bottom: 16rpx;

			.goods_key {
				color: #808388;
			}

			.goods_value {
				flex: 1;
				color: #202122;
			}

			.copy {
				margin-left: 14rpx;
				color: #6FCB28;
			}
		}
		.refund{
			display: flex;
			justify-content: flex-end;
			view{
				display: flex;
				align-items: center;
				justify-content: center;
				padding: 6rpx 25rpx;
				color: #757575;
				font-size: 24rpx;
				border: 1rpx solid #d5d5d5;
				box-shadow: 11rpx 11rpx 5rpx #e8e8e8;
				border-radius: 10rpx;
			}
		}
	}

	.order-detail-phone {
		display: flex;
		justify-content: flex-end;
		background-color: #fff;
		padding: 12rpx 30rpx 24rpx 0;

		.order-detail-phone-button {
			display: flex;
			justify-content: center;
			align-items: center;
			width: 216rpx;
			height: 60rpx;
			font-size: 26rpx;
			border: 2rpx solid #6fcb28;
			border-radius: 12rpx;
			
			.phone_icon {
				color: #6FCB28;
				margin-top: 2rpx;
			}
		}
		
		.order-detail-phone-button1{
			margin-right: 15rpx;
			display: flex;
			justify-content: center;
			align-items: center;
			width: 216rpx;
			height: 60rpx;
			font-size: 26rpx;
			border-radius: 12rpx;
			color: #757575;
			border: 1rpx solid #d5d5d5;
			box-shadow: 5rpx 5rpx 5rpx #e8e8e8;
		}
	}
	.order-detail-list_pay {
		width: 100%;
		position: fixed;
		bottom: 0;
		background-color: #fff;
		border-top: 1rpx solid #f3f4f6;

		.order-detail-list_pay-content {
			padding: 20rpx 15rpx;
			box-sizing: border-box;
			display: flex;
			justify-content: space-between;
			align-items: center;

			.order-detail-list_pay-num {
				// width: 25%;
				flex: 1;
				margin-right: 10rpx;
				display: flex;
				align-items: center;
				font-size: 24rpx;
				color: #202122;
                text:nth-child(1){
					
				}
				text.money {
					flex: 1;
					font-size: 26rpx;
					color: #FA5B07;
					font-weight: bold;
				}
			}

			.order-detail-list_pay-button {
				display: flex;

				text {
					padding: 8rpx 15rpx;
					color: white;
					border-radius: 8rpx;
					text-align: center;
					font-size: 22rpx;
				}
			}
		}

	}

	.order-detail-logistics_info {
		width: 100%;
		background-color: #fff;
		margin-top: 21rpx;
		font-size: 26rpx;

		&-title {
			display: flex;
			justify-content: space-between;
			height: 80rpx;
			padding: 0 32rpx;
			align-items: center;

			text {
				font-size: 28rpx;
				font-family: PingFang SC, PingFang SC-Medium;
				font-weight: 500;
				color: #202122;
			}

			text.logistics_status {
				width: 86rpx;
				height: 42rpx;
				line-height: 42rpx;
				text-align: center;
				background: #f2dfd1;
				border-radius: 4rpx;
				font-size: 26rpx;
				font-family: PingFang SC, PingFang SC-Medium;
				font-weight: 500;
				color: #D76411;
			}
		}

		&-address {
			padding: 20rpx 32rpx 10rpx 32rpx;
			border-top: 2rpx solid #f3f4f6;
			font-size: 24rpx;
		}

		.logistics_info-address-item {
			margin-bottom: 20rpx;
			display: flex;

			.address_key {
				margin-right: 20rpx;
			}

			.address_value {
				flex: 1;
				view{
					margin-bottom: 10rpx;
				}
			}
		}

		.logistics_info-methods-item {
			display: flex;
			margin-top: 14rpx;

			.specific_methods {
				width: 143rpx;
			}
		}

		&-specific {
			width: 100%;
			height: 100%;
			background-color: #fff;

		}

		&-not_available {
			border-top: 2rpx solid #f3f4f6;
			height: 128rpx;
			padding-top: 48rpx;
			padding-left: 280rpx;
			color: #808388;
			font-size: 24rpx;
			font-family: PingFang SC, PingFang SC-Regular;
			font-weight: 400;
		}

		&-third_logistics_more {
			padding-left: 32rpx;
			border-top: 2rpx solid #f3f4f6;

			.third_logistics_more-item {
				padding-top: 24rpx;
				padding-right: 32rpx;
				padding-bottom: 24rpx;
				font-size: 24rpx;
				color: #808388;
				border-bottom: 1px solid #f3f4f6;

				&-num {
					display: flex;
					justify-content: space-between;
					margin-bottom: 10rpx;

					&>text {
						font-size: 26rpx;
						font-family: PingFang SC, PingFang SC-Medium;
						font-weight: 500;
						color: #202122;
					}
				}

				&-count {
					display: flex;
					margin-bottom: 10rpx;

					.left {
						width: 164rpx;
					}
				}

				&-time {
					display: flex;
					justify-content: space-between;

					.left {
						display: flex;

						text.create_time {
							width: 164rpx;
						}
					}

					.right {
						font-weight: 500;
					}
				}
			}

			.third_logistics_more-button {
				display: flex;
				justify-content: flex-end;
				padding-right: 32rpx;
				padding-top: 30rpx;
				padding-bottom: 30rpx;
				font-size: 24rpx;

				text {
					text-align: center;
					line-height: 52rpx;
				}

				.left {
					width: 148rpx;
					height: 52rpx;
					border: 2rpx solid #6fcb28;
					border-radius: 6rpx;
				}

				.right {
					width: 148rpx;
					height: 52rpx;
					background-color: #6fcb28;
					border: 2rpx solid #6fcb28;
					border-radius: 6rpx;
					color: white;
					margin-left: 19rpx;
				}
			}
		}

		&-self_logistics {
			padding-left: 32rpx;
			border-top: 2rpx solid #f3f4f6;

			.self_logistics-item {
				padding-top: 24rpx;
				padding-right: 32rpx;
				padding-bottom: 24rpx;
				font-size: 24rpx;
				color: #808388;
				border-bottom: 1px solid #f3f4f6;

				&-num {
					display: flex;
					justify-content: space-between;
					margin-bottom: 10rpx;

					&>text {
						font-size: 26rpx;
						font-family: PingFang SC, PingFang SC-Medium;
						font-weight: 500;
						color: #202122;
					}
				}

				&-count {
					display: flex;
					margin-bottom: 10rpx;

					.left {
						width: 164rpx;
					}
				}

				&-money,
				&-time {
					display: flex;
					margin-bottom: 12rpx;

					.left {
						width: 164rpx;
					}

					.right {
						font-family: PingFang SC, PingFang SC-Regular;
						font-weight: 400;
					}
				}

				&-money {
					.right {
						color: #ff7816;
					}
				}

				&-remark {
					display: flex;
					justify-content: space-between;

					.left {
						display: flex;

						text.remark {
							width: 164rpx;
						}
					}

					.right {
						color: #FF7816;
						font-weight: 500;
					}
				}

			}

			.self_logistics-button {
				display: flex;
				justify-content: flex-end;
				padding-right: 32rpx;
				padding-top: 30rpx;
				padding-bottom: 30rpx;
				font-size: 24rpx;

				text {
					text-align: center;
					line-height: 52rpx;
				}

				.left {
					width: 148rpx;
					height: 52rpx;
					border: 2rpx solid #6fcb28;
					border-radius: 6rpx;
				}

				.right {
					width: 148rpx;
					height: 52rpx;
					background-color: #6fcb28;
					border: 2rpx solid #6fcb28;
					border-radius: 6rpx;
					color: white;
					margin-left: 19rpx;
				}
			}
		}

		&-offline_logistics {
			.warm_tip {
				color: #ff7816;
				font-size: 24rpx;
				font-family: PingFang SC, PingFang SC-Regular;
				font-weight: 400;
				margin-top: -14rpx;
				margin-left: 164rpx;
			}

			.track_num {
				display: flex;
				font-size: 24rpx;
				padding-left: 32rpx;
				margin-top: 12rpx;

				.key {
					width: 164rpx;
				}

				.value {
					margin-right: 14rpx;
				}

				.copy {
					color: #6FCB28;
				}
			}

			.offline_button {
				display: flex;
				justify-content: flex-end;
				padding-right: 32rpx;
				padding-top: 61rpx;
				padding-bottom: 30rpx;

				text {
					color: white;
					width: 148rpx;
					height: 52rpx;
					background: #6fcb28;
					border: 2rpx solid #6fcb28;
					border-radius: 6rpx;
					font-size: 24rpx;
					text-align: center;
					line-height: 52rpx;
				}
			}
		}

		&-third_logistics_single {
			padding-left: 32rpx;
			border-top: 2rpx solid #f3f4f6;

			.third_logistics_single-item {
				padding-top: 24rpx;
				padding-right: 32rpx;
				padding-bottom: 24rpx;
				font-size: 24rpx;
				color: #808388;
				border-bottom: 1px solid #f3f4f6;

				&-num {
					display: flex;
					justify-content: space-between;
					margin-bottom: 10rpx;

					&>text {
						font-size: 26rpx;
						font-family: PingFang SC, PingFang SC-Medium;
						font-weight: 500;
						color: #202122;
					}
				}

				&-count {
					display: flex;
					margin-bottom: 10rpx;

					.left {
						width: 164rpx;
					}
				}

				&-time {
					display: flex;
					justify-content: space-between;

					.left {
						display: flex;

						text.create_time {
							width: 164rpx;
						}
					}

					.right {
						font-weight: 500;
					}
				}
			}

			.third_logistics_single-button {
				display: flex;
				justify-content: flex-end;
				padding-right: 32rpx;
				padding-top: 30rpx;
				padding-bottom: 30rpx;
				font-size: 24rpx;

				text {
					text-align: center;
					line-height: 52rpx;
				}

				.left {
					width: 148rpx;
					height: 52rpx;
					border: 2rpx solid #6fcb28;
					border-radius: 6rpx;
				}

				.right {
					width: 148rpx;
					height: 52rpx;
					background-color: #6fcb28;
					border: 2rpx solid #6fcb28;
					border-radius: 6rpx;
					color: white;
					margin-left: 19rpx;
				}
			}
		}

	}
</style>
