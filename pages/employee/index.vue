<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="员工列表" rightBtn="添加员工" @rightClick="handleGo" :showBack="true"></bc-title>
		<view class="content">
			<view class="item" v-for="item in employeeList" :key="item.employee_id">
				<view class="img" @click="handleSetting(item.user_id)">
					<image v-if="item.image_url" :src="item.image_url" style="width: 120rpx;height: 120rpx;" :lazy-load="true" mode="aspectFill"></image>
					<image v-else src="/static/images/status/noimg.png" style="width: 120rpx;height: 120rpx;" :lazy-load="true" mode="aspectFill"></image>
				</view>
				<view class="info" @click="handleSetting(item.user_id)">
					<view class="name">
						{{item.name}}
					</view>
					<view class="phone">
						{{item.phone}}
					</view>
				</view>
				<view class="icon" @click="handleClick(item.employee_id)">
					修改
				</view>
			</view>
			<bc-loadmore style="background-color: #f8f8f8;" :status="loadStatus" @load="load"></bc-loadmore>
		</view>
	</view>
</template>

<script defer>
	import {
		employeeList
	} from '@/api/company.js'
	export default {
		data() {
			return {
				loadStatus: 'loading',
				// 导航栏高度
				navBarHeight: 90,
				params: {
					company_id: uni.getStorageSync('userInfo').user_company_id,
					status: 1,
					desc: "",
					order_by: "",
					page: 1,
					size: 15,
					keyword: ""
				},
				employeeList:[]
			};
		},
		onLoad() {
			this.getEmployeeList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getEmployeeList()
			}, 100);
		},
		// 下拉刷新
		onPullDownRefresh() {
			this.params.page = 1
			setTimeout(() => {
				this.getEmployeeList()
			}, 100);
			uni.stopPullDownRefresh(); //停止刷新
		},
		methods: {
			sendEmployee(){
				this.params.page = 1
				this.employeeList = []
				this.getEmployeeList()
			},
			goBack() {
				uni.navigateBack({
					data: 1
				})
			},
			handleGo() {
				uni.navigateTo({
					url: "/pages/employee/addEmployee"
				})
			},
			handleSetting(id){
				uni.navigateTo({
					url: "/pages/role/settingUser?id=" + id
				})
			},
			handleClick(id){
				uni.navigateTo({
					url: "/pages/employee/addEmployee?id=" + id
				})
			},
			getEmployeeList() {
				this.loadStatus = 'loading'
				employeeList(this.params).then(res => {
					if (this.params.page == 1) {
						this.employeeList = res.list
					} else {
						this.employeeList = [...this.employeeList, ...res.list]
					}
					if (this.employeeList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.employeeList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
					this.loadStatus = 'empty';
				})
			},
			load() {
				this.getEmployeeList()
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		height: 100vh;
		background-color: #f8f8f8;

		.content {
			width: 100%;
			background-color: #fff;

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
					image {
						width: 120rpx;
						height: 120rpx;
						border-radius: 50%;
					}
				}

				.info {
					margin-left: 20rpx;
					flex: 1;

					.name {
						margin-bottom: 10rpx;
						font-size: 26rpx;
					}

					.phone {
						font-size: 26rpx;
					}
				}

				.icon {
					width: 100rpx;
					text-align: right;
					font-size: 26rpx;
				}
			}
		}
	}
</style>