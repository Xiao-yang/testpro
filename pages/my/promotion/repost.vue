<template>
	<view class="box">
		<bc-title title="新增转介绍信息" :showBack="true"></bc-title>
		<view class="content">
			<view class="title bc-musts">
				新用户姓名
			</view>
			<view class="input">
				<input type="text" placeholder="请填写新用户姓名" border="bottom" v-model="params.name"
					style="background-color: #fff;" />
			</view>
			<view class="title bc-musts">
				新用户手机号
			</view>
			<view class="input">
				<input type="number" placeholder="请填写新用户手机号" border="bottom" maxlength="11" v-model="params.phone"
					style="background-color: #fff;" />
			</view>
			<view class="title bc-musts">
				新用户所在城市
			</view>
			<view class="input" @click="showArea = true">
				<input disabled placeholder="请选择新用户所在城市" border="bottom" v-model="bankArea"
					style="background-color: #fff;pointer-events: none;" />
			</view>
			<view class="title bc-musts">
				新用户地址
			</view>
			<view class="input">
				<input placeholder="请填写新用户地址" border="bottom" v-model="params.address"
					style="background-color: #fff;" />
			</view>
		</view>
		<view class="btn">
			<view class="" @click="handleCommit">
				确认
			</view>
		</view>
		<bc-area :level="3" v-model="showArea" @confirm="handleArea" @close="showArea = false"></bc-area>
	</view>
</template>

<script>
    import {
		merchantPromotionTransferListCreateView
	} from '@/api/user.js'
	export default {
		data() {
			return {
				showArea: false,
				bankArea: '',
				params: {
					user_id: "",
					phone: "",
					name: "",
					address: "",
					province: "",
					city: "",
					district: ""
				}
			}
		},
		onLoad(){
		},
		methods: {
			handleArea(val){
				this.bankArea = val[0].name + val[1].name + val[2].name
				this.params.province = val[0].name
				this.params.city = val[1].name
				this.params.district = val[2].name
				this.showArea = false
			},
			handleCommit(){
				if (this.params.name == '') {
					uni.$u.toast('请填写新用户姓名');
					return
				}
				if (this.params.phone == '') {
					uni.$u.toast('请填写新用户手机号');
					return
				}
				if (!/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.params.phone)) {
					uni.$u.toast('请输入正确的新用户手机号');
					return
				}
				if (this.params.province == '') {
					uni.$u.toast('请选择新用户所在城市');
					return
				}
				if (this.params.address == '') {
					uni.$u.toast('请填写新用户地址');
					return
				}
				this.params.user_id = uni.getStorageSync('userInfo').user_id
				merchantPromotionTransferListCreateView(this.params).then(res => {
					uni.$u.toast('新增成功');
					setTimeout(() => {
						var pages = getCurrentPages();
						var prevPage = pages[pages.length - 2]; //上一个页面
						prevPage.$vm.sendRepost('111'); // sendValue是A页面自定义的方法
						uni.navigateBack()
					}, 500)
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			}
		}
	}
</script>

<style>
	page{
		background-color: #f8f8f8;
	}
</style>
<style lang="less" scoped>
	.box {
		.content{
			padding: 20rpx;
			padding-bottom: 100rpx;
			
			.title {
				padding: 10rpx 0rpx;
				font-size: 26rpx;
				box-sizing: border-box;
			}
			
			.type {
				padding: 30rpx 0rpx;
				box-sizing: border-box;
			}
			
			.upload {
				padding: 20rpx 0rpx;
				display: flex;
				box-sizing: border-box;
			
				.text {
					font-size: 26rpx;
					color: #b7b7b7;
				}
			}
			
			.input {
				padding: 10rpx 0rpx 40rpx 0rpx;
				box-sizing: border-box;
			
				.tip {
					padding: 10rpx 0rpx 0rpx 20rpx;
					font-size: 25rpx;
					color: red;
					box-sizing: border-box;
				}
				input{
					height: 75rpx;
					padding: 0rpx 20rpx;
					box-sizing: border-box;
					font-size: 26rpx;
					border-bottom: 1rpx solid #b7b7b7;
				}
			}
		}
		
		.btn {
			position: fixed;
			left: 0;
			bottom: 0;
			width: 100%;
			height: 120rpx;
			background-color: #fff;
			border-top: 1rpx solid #f8f8f8;
			
			view{
				margin: 0 auto;
				margin-top: 20rpx;
				width: 90%;
				height: 80rpx;
				line-height: 80rpx;
				text-align: center;
				background-color: #6cd12d;
				color: #fff;
				font-size: 26rpx;
			}
		}
	}
</style>