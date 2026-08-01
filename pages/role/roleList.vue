<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="角色列表" rightBtn="添加角色" @rightClick="handleGo" :showBack="true"></bc-title>
		<view class="content">
			<view class="item" v-for="item in roleList" :key="item.role_id" @click="handleSetting(item.role_id)">
				<view class="img">
					<image v-if="item.role_image" :src="item.role_image" style="width: 120rpx;height: 120rpx;" :lazy-load="true" mode="aspectFill"></image>
					<image v-else src="/static/images/status/noimg.png" style="width: 120rpx;height: 120rpx;" :lazy-load="true" mode="aspectFill"></image>
				</view>
				<view class="info">
					<view class="name">
						{{item.role_name}}
					</view>
					<view class="phone">
						{{item.role_note}}
					</view>
				</view>
				<view class="icon" @click.stop="handleClick(item.role_id)">
					修改
				</view>
			</view>
			<bc-loadmore style="background-color: #f8f8f8;" :status="loadStatus" @load="load"></bc-loadmore>
		</view>
	</view>
</template>

<script defer>
	import {
		roleList
	} from '@/api/role.js'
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
				roleList:[]
			};
		},
		onLoad() {
			this.getRoleList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getRoleList()
			}, 100);
		},
		// 下拉刷新
		onPullDownRefresh() {
			this.params.page = 1
			setTimeout(() => {
				this.getRoleList()
			}, 100);
			uni.stopPullDownRefresh(); //停止刷新
		},
		methods: {
			sendRole(){
				this.params.page = 1
				this.roleList = []
				this.getRoleList()
			},
			goBack() {
				uni.navigateBack({
					data: 1
				})
			},
			handleGo() {
				uni.navigateTo({
					url: "/pages/role/addRole"
				})
			},
			handleClick(id){
				uni.navigateTo({
					url: "/pages/role/addRole?id=" + id
				})
			},
			handleSetting(id){
				uni.navigateTo({
					url: "/pages/role/settingRole?id=" + id
				})
			},
			getRoleList() {
				this.loadStatus = 'loading'
				roleList(this.params).then(res => {
					if (this.params.page == 1) {
						this.roleList = res.list
					} else {
						this.roleList = [...this.roleList, ...res.list]
					}
					if (this.roleList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.roleList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			load() {
				this.getRoleList()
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