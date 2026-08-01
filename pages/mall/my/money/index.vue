<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="我的储值卡" :showBack="true"></bc-title>
		<view class="content">
			<view class="item" v-for="(item, index) in cardList" :key="item.id" @click="handleGoDetail(item, index)">
				<view class="name">
					<view class="bc-line-1">
						{{item.value_card_name}}
					</view>
					<view :style="{paddingRight: isSelect ? '25rpx' : '0rpx'}">
						<text style="font-size: 30rpx;">￥</text>{{item.available_amount}}
					</view>
				</view>
				<view class="price">
					<view class="">
						未使用本金
					</view>
					<view class="">
						<text style="font-size: 20rpx;">￥</text>{{item.unused_principal}}
					</view>
				</view>
				<view class="price">
					<view class="">
						未使用优惠
					</view>
					<view class="">
						<text style="font-size: 20rpx;">￥</text>{{item.unused_bonus}}
					</view>
				</view>
				<view class="time">
					<view class="text" v-if="item && item.c_time">
						有效期：长期有效<!-- {{item.c_time.split(" ")[0]}} - {{item.expire_time.split(" ")[0]}} -->
					</view>
					<view class="btn" v-if="!isSelect" @click.stop="handleGoLog(item.id)">
						消费记录
					</view>
				</view>
				<view class="check" v-if="isSelect">
					<image src="/static/icons/check.png" mode="" v-if="Index === index"></image>
					<image src="/static/icons/no-check.png" mode="" v-else></image>
				</view>
			</view>
			<bc-loadmore :status="loadStatus"></bc-loadmore>
		</view>
		<view class="btns" v-if="isSelect && cardList.length > 0">
		    <view class="">
		    	<text>抵扣：</text>
				<text v-if="selectCard && selectCard.id">
					{{selectCard.value_card ? selectCard.value_card.discount_percent : 0}}%
				</text>
				<text v-else><text style="font-size: 24rpx;">￥</text>0</text>
		    </view>
			<view class="" @click="handleCommit">
				{{selectCard.id ? '使用' : '不使用'}}
			</view>
		</view>
	</view>
</template>

<script>
	import {
		mallUserValueCardList
	} from "@/api/mall.js"
	export default {
		data() {
			return {
				statusBarHeight: 0,
				loadStatus: 'loading',
				params: {
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 20,
					keyword: "",
					status: 0,
					card_id: '',
					card_type: '',
 					platform: 1
				},
				cardList: [],
				isSelect: false,
				cardId: '',
				selectCard: {},
				Index: 0
			}
		},
		onLoad(options) {
			if(options.id){
				this.cardId = options.id
				this.params.status = 1
				this.params.card_type = 1
				this.isSelect = true
			}
			if(options.card_id){
				this.params.card_id = options.card_id
				this.params.card_type = 2
			}
			this.getCardList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getCardList()
			}, 100);
		},
		methods: {
			handleCommit(){
				var pages = getCurrentPages();
				var prevPage = pages[pages.length - 2];
				prevPage.$vm.selectCard(this.selectCard);
				uni.navigateBack()
			},
			handleGoDetail(item, index) {
				if (this.isSelect) {
					if(this.Index === index){
						this.Index = -1
						this.selectCard = {}
					}else{
						this.Index = index
						this.selectCard = item
					}
				} else {
					uni.navigateTo({
						url: "/pages/mall/my/money/userCardDetail?id=" + item.id
					})
				}
			},
			handleGoLog(id){
				uni.navigateTo({
					url: "/pages/mall/my/money/cardLogList?id=" + id
				})
			},
			handleGo(id){
				uni.navigateTo({
					url: "/pages/mall/my/money/userCardDetail?id=" + id
				})
			},
			getCardList() {
				this.loadStatus = 'loading'
				mallUserValueCardList(this.params).then(res => {
					if (this.params.page == 1) {
						this.cardList = res.list
					} else {
						this.cardList = [...this.cardList, ...res.list]
					}
					if (this.cardList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.cardList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
					
					if(this.isSelect && this.cardList.length > 0){
						let i = this.cardList.findIndex(item => item.id == this.cardId)
						if(i !== -1){
							this.Index = i
							this.selectCard = this.cardList[i]
						}else{
							this.selectCard = this.cardList[0]
						}
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			}
		}
	}
</script>
<style>
	page {
		background-color: #f6f7f9;
	}
</style>
<style lang="scss">
	.box {
		width: 100%;
		.content{
			padding: 20rpx;
			width: 100%;
			font-size: 26rpx;
			.item{
				position: relative;
				margin-bottom: 20rpx;
				padding: 20rpx 30rpx;
				width: 100%;
				border-radius: 15rpx;
				background-color: #fff;
				box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
				.name{
					padding-bottom: 15rpx;
					margin-bottom: 20rpx;
					display: flex;
					align-items: center;
					font-size: 28rpx;
					border-bottom: 1rpx solid #f0f0f0;
					view:nth-child(1){
						flex: 1;
					}
					view:nth-child(2){
						margin-left: 15rpx;
						color: #ff9500;
						font-size: 32rpx;
						font-weight: bold;
					}
				}
				.price{
					margin-bottom: 10rpx;
					display: flex;
					align-items: center;
					justify-content: space-between;
					text-align: right;
					font-size: 24rpx;
					color: #757575;
				}
				.time{
					margin-top: 20rpx;
					display: flex;
					align-items: center;
					justify-content: space-between;
					.text{
						font-size: 22rpx;
						color: #757575;
					}
					.btn{
						padding: 10rpx 20rpx;
						background-color: #f3d5a9;
						background: linear-gradient(100deg, #f3e3c9, #f3d4a6);
						font-size: 22rpx;
						color: #8c6b44;
						border-radius: 20rpx;
					}
				}
				.check{
					position: absolute;
					top: 3rpx;
					right: 3rpx;
					image{
						width: 50rpx;
						height: 50rpx;
						background-color: #fff;
						border-radius: 50%;
					}
				}
			}
		}
		.btns {
			display: flex;
			align-items: center;
			justify-content: center;
			position: fixed;
			left: 0;
			bottom: 0;
			width: 100%;
			height: 120rpx;
			
			view:nth-child(1) {
				padding-left: 30rpx;
				width: 70%;
				height: 90rpx;
				line-height: 90rpx;
				background-color: #000;
				color: #fff;
				font-size: 26rpx;
				border-radius: 45rpx 0rpx 0rpx 45rpx;
			}
		
			view:nth-child(2) {
				width: 25%;
				height: 90rpx;
				line-height: 90rpx;
				text-align: center;
				background-color: #ef2a44;
				color: #fff;
				font-size: 26rpx;
				border-radius: 0rpx 45rpx 45rpx 0rpx;
			}
		}
	}
</style>