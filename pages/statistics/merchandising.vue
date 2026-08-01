<template>
	<view class="box">
		<bc-title title="采购账单" :showBack="true"></bc-title>
		<u-sticky>
			<SelectTime @commit="handleCommit" @search="handleSearch" :showSearch="true"></SelectTime>
		</u-sticky>
		<view class="list">
			<view class="item" v-for="item in SupplierList" :key="item.supplier_id" @click="handleGo(item.supplier_id)">
				<view class="img">
					<image src="/static/images/noLoginIcon.png" style="width: 120rpx;height: 120rpx;" :lazy-load="true" mode="aspectFill"></image>
				</view>
				<view class="info">
					<view class="name">
						供应商名称: {{item.supplier_name}}
					</view>
					<view class="phone">
						已付金额: {{item.total_pay_price}} 元
					</view>
					<view class="phone">
						销售金额: {{item.total_sale_price}} 元
					</view>
					<view class="phone" style="color: red;">
						欠款金额: {{item.total_debt_price}} 元
					</view>
				</view>
			</view>
		</view>
		<bc-loadmore :status="loadStatus" @load="load"></bc-loadmore>
	</view>
</template>

<script defer>
	import SelectTime from './component/selectTime.vue'
	import {
		statisticsSupplierList
	} from "@/api/user.js"
	export default {
		components:{
			SelectTime
		},
		data() {
			return {
				loadStatus: 'loading',
				params: {
					company_id: 0,
					desc: "123",
					order_by: "",
					page: 1,
					size: 20,
					start_date: "",
					end_date: "",
					keyword: ""
				},
				SupplierList: []
			}
		},
		onLoad() {
			this.getSupplierList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getSupplierList()
			}, 100);
		},
		// 下拉刷新
		onPullDownRefresh() {
			this.params.page = 1
			this.params.keyword = ''
			setTimeout(() => {
				this.getSupplierList()
			}, 100);
			uni.stopPullDownRefresh(); //停止刷新
		},
		methods: {
			handleSearch(data){
				this.params.keyword = data.keyword
				this.params.page = 1
				this.SupplierList = []
				this.getSupplierList()
			},
			handleCommit(data){
				this.params.end_date = data.end_date
				this.params.start_date = data.start_date
				this.params.page = 1
				this.SupplierList = []
				this.getSupplierList()
			},
			handleGo(id) {
				let obj = {
					ID: id,
					end_date: this.params.end_date,
					start_date: this.params.start_date
				}
				let url = uni.$u.queryParams(obj)
				uni.navigateTo({
					url: `/pages/order/purchaseRecord?${url}`
				})
			},
			getSupplierList() {
				this.loadStatus = 'loading'
				this.params.company_id = uni.getStorageSync('userInfo').user_company_id
				if(this.params.end_date){
					this.params.end_date = this.params.end_date.split(/[\t\r\f\n\s]*/g).join('');
				}
				if(this.params.start_date){
					this.params.start_date = this.params.start_date.split(/[\t\r\f\n\s]*/g).join('');
				}
				statisticsSupplierList(this.params).then(res => {
					if (this.params.page == 1) {
						this.SupplierList = res.list
					} else {
						this.SupplierList = [...this.SupplierList, ...res.list]
					}
					if (this.SupplierList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.SupplierList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			load() {
				this.getSupplierList()
			},
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		width: 100%;
		.list {
			.item {
				padding: 20rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				width: 100%;
				box-sizing: border-box;
				color: #333;
				border-bottom: 1rpx solid #f8f8f8;

				.img {
					margin-right: 20rpx;

					image {
						width: 120rpx;
						height: 120rpx;
						border-radius: 50%;
					}
				}

				.info {
					flex: 1;

					.name {
						font-size: 26rpx;
						font-weight: bold;
					}

					.phone {
						font-size: 24rpx;
					}
				}
			}
		}
	}
</style>