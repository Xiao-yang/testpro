<template>
	<view class="box">
		<bc-title title="销售账单" :showBack="true"></bc-title>
		<u-sticky>
			<SelectTime @commit="handleCommit" @search="handleSearch" :showSearch="true"></SelectTime>
		</u-sticky>
		<view class="list">
			<view class="item" v-for="item in ClientList" :key="item.customer_id" @click="handleGo(item.customer_id)">
				<view class="img">
					<image src="/static/images/noLoginIcon.png" style="width: 120rpx;height: 120rpx;" :lazy-load="true" mode="aspectFill"></image>
				</view>
				<view class="info">
					<view class="name">
						客户名称: {{item.customer_name}}
					</view>
					<view class="phone">
						客户积分: {{item.customer_credit}}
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
		statisticsClientList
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
				ClientList: []
			}
		},
		onLoad() {
			this.getClientList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getClientList()
			}, 100);
		},
		// 下拉刷新
		onPullDownRefresh() {
			this.params.page = 1
			this.params.keyword = ''
			setTimeout(() => {
				this.getClientList()
			}, 100);
			uni.stopPullDownRefresh(); //停止刷新
		},
		methods: {
			handleSearch(data){
				this.params.keyword = data.keyword
				this.params.page = 1
				this.ClientList = []
				this.getClientList()
			},
			handleCommit(data){
				this.params.end_date = data.end_date
				this.params.start_date = data.start_date
				this.params.page = 1
				this.ClientList = []
				this.getClientList()
			},
			handleGo(id) {
				let obj = {
					ID: id,
					end_date: this.params.end_date,
					start_date: this.params.start_date
				}
				let url = uni.$u.queryParams(obj)
				uni.navigateTo({
					url: `/pages/order/salesRecord?${url}`
				})
			},
			getClientList() {
				this.loadStatus = 'loading'
				this.params.company_id = uni.getStorageSync('userInfo').user_company_id
				if(this.params.end_date){
					this.params.end_date = this.params.end_date.split(/[\t\r\f\n\s]*/g).join('');
				}
				if(this.params.start_date){
					this.params.start_date = this.params.start_date.split(/[\t\r\f\n\s]*/g).join('');
				}
				statisticsClientList(this.params).then(res => {
					if (this.params.page == 1) {
						this.ClientList = res.list
					} else {
						this.ClientList = [...this.ClientList, ...res.list]
					}
					if (this.ClientList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.ClientList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			load() {
				this.getClientList()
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