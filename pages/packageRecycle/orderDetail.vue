<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title :title="type === 'sales' ? '处置开单详情' : '回收开单详情'" :showBack="true"></bc-title>
		<view class="content">
			<!-- 商品列表 -->
			<view class="title">
				包装列表
			</view>
			<view class="goods_list">
				<view class="item" v-for="(item, index) in orderData.waste_goods_list" :key="item.id">
					<view class="img">
						<image v-if="item.goods_image" :src="item.goods_image" :lazy-load="true" mode="aspectFill">
						</image>
						<image v-else src="/static/images/status/noimg.png" :lazy-load="true" mode="aspectFill"></image>
					</view>
					<view class="info">
						<view class="name">
							{{item.waste_name}}
						</view>
						<view class="price">
							<view class="left" style="width: 100%;">
								<view
									style="display: flex;width: 100%;border-bottom: 1rpx solid #f8f8f8;background-color: #f8f8f8;">
									<view style="width: 33%;font-size: 26rpx">
										形状: {{item.waste_shape}}
									</view>
									<view style="width: 33%;font-size: 26rpx">
										类型: {{item.waste_type}}
									</view>
									<view style="width: 33%;font-size: 26rpx">
										尺寸: {{item.waste_size}}
									</view>
								</view>
								<view class="">
									回收数量: {{item.waste_count}} {{item.waste_count_unit}}
								</view>
								<view class="">
									回收单价: {{item.waste_price}} 元
								</view>
								<view class="">
									回收总价: {{item.waste_count * item.waste_price}} 元
								</view>
							</view>
						</view>
					</view>
					<view class="icon">
					</view>
				</view>
			</view>

			<view class="cell">
				<view class="item1">
					<view class="title1">
						{{type === 'sales' ? '买家' : '卖家'}}名称:
					</view>
					<view class="text">
						{{type === 'sales' ? orderData.buyer_name : orderData.sale_name}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						{{type === 'sales' ? '买家' : '卖家'}}电话:
					</view>
					<view class="text">
						{{type === 'sales' ? orderData.buyer_phone : orderData.sale_phone}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						{{type === 'sales' ? '买家' : '卖家'}}证件号:
					</view>
					<view class="text">
						{{type === 'sales' ? orderData.buyer_cert : orderData.sale_cert}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						{{type === 'sales' ? '买家' : '卖家'}}公司:
					</view>
					<view class="text">
						{{type === 'sales' ? orderData.buyer_company : orderData.sale_company}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						{{type === 'sales' ? '买家' : '卖家'}}地址:
					</view>
					<view class="text">
						{{type === 'sales' ? (orderData.buyer_address):(orderData.sale_address)}}
					</view>
					<view class="icon">
					</view>
				</view>
			</view>
			<view class="cell">
				<view class="item1">
					<view class="title1">
						开单日期:
					</view>
					<view class="text">
						{{orderData.order_create_time}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						备注:
					</view>
					<view class="text">
						{{orderData.note}}
					</view>
					<view class="icon">
					</view>
				</view>
			</view>

			<view class="cell">
				<view class="item1">
					<view class="title1">
						废品数量:
					</view>
					<view class="text">
						{{orderData.waste_count}}
					</view>
					<view class="icon">
					</view>
				</view>
				<view class="item1">
					<view class="title1">
						废品总价:
					</view>
					<view class="text">
						{{orderData.waste_total_price}} 元
					</view>
					<view class="icon">
					</view>
				</view>
			</view>

			<view class="upload">
				<view class="text">
					相关照片:
				</view>
				<view class="up">
					<!-- <image style="width: 140rpx;height: 140rpx;" :src="item.url" mode="aspectFill" v-for="(item, index) in fileList3" :key="index"></image> -->
					<u-upload disabled :deletable="false" :fileList="fileList3" @afterRead="afterRead"
						@delete="deletePic" name="1" multiple :maxCount="3" :previewFullImage="true"></u-upload>
				</view>
			</view>

			<view class="btn">
				<view class="item" @click="handleDel">
					<view class="img">
						<image src="/static/icons/icon6.png" mode=""></image>
					</view>
					<view class="text">
						删除订单
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script defer>
	import {
		wasteBuyOrderDetail,
		wasteSaleOrderDetail,
		wasteBuyOrderUpdate,
		wasteSaleOrderUpdate
	} from '@/api/packageRecycle.js'
	export default {
		data() {
			return {
				// 导航栏高度
				fileList3: [],
				orderData: {},
				orderId: '',
				type: '',
				list3: [],
				orderName: '销售订单',
			};
		},
		onLoad(options) {
			this.type = options.type
			this.orderId = options.id
			this.getDetail()
		},
		onShow() {

		},
		methods: {
			handleDel() {
				uni.showModal({
					title: '提示',
					content: '确定要删除吗',
					success: (res) => {
						if (res.confirm) {
							this.orderData.status = 0
							let obj = {
								order_id: this.orderId,
								order_status: this.orderData.order_status,
								status: -1,
								note: ""
							}
							// 销售
							if (this.type === 'sales') {
								wasteSaleOrderUpdate(obj).then(result => {
									uni.$u.toast('删除成功!');
									setTimeout(() => {
										var pages = getCurrentPages();
										var prevPage = pages[pages.length - 2]; //上一个页面
										if(prevPage.$vm.delData){
											prevPage.$vm.delData(this.checkList);
										}
										uni.navigateBack()
									}, 300)
								}).catch(err => {
									uni.$u.toast(err.msg);
								})
							} else {
								wasteBuyOrderUpdate(obj).then(result => {
									uni.$u.toast('删除成功!');
									setTimeout(() => {
										var pages = getCurrentPages();
										var prevPage = pages[pages.length - 2]; //上一个页面
										if(prevPage.$vm.delData){
											prevPage.$vm.delData(this.checkList);
										}
										uni.navigateBack()
									}, 300)
								}).catch(err => {
									uni.$u.toast(err.msg);
								})
							}
						}
					}
				});
			},
			handlePhone(phone) {
				uni.makePhoneCall({
					phoneNumber: phone, //仅为示例
					success: () => {
						console.log("拨打电话成功！")
					},
					fail: () => {
						uni.showToast({
							title: "请开启拨号权限",
							icon: 'error',
							duration: 2000
						})
					}
				})
			},
			goBack() {
				uni.navigateBack({
					data: 1
				})
			},
			afterRead(item) {
				
			},
			deletePic(event) {
			},
			getDetail() {
				// 销售
				if (this.type === 'sales') {
					wasteSaleOrderDetail({
						order_id: this.orderId
					}).then(res => {
						this.orderData = res
						this.fileList3 = []
						if (res.image_list.length > 0) {
							res.image_list.forEach(item => this.fileList3.push({ url: item }))
						}
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				} else {
					wasteBuyOrderDetail({
						order_id: this.orderId
					}).then(res => {
						this.orderData = res
						this.fileList3 = []
						if (res.image_list.length > 0) {
							res.image_list.forEach(item => this.fileList3.push({ url: item }))
						}
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				}
			},
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		width: 100%;
		background-color: #f8f8f8;

		.content {
			padding: 0rpx 0rpx 20rpx 0rpx;
			width: 100%;
			box-sizing: border-box;
			font-size: 26rpx !important;
			color: #333 !important;

			.title {
				padding: 20rpx 20rpx 20rpx 20rpx;
				width: 100%;
				box-sizing: border-box;
				background-color: #fff;
			}

			.goods_list {
				padding-bottom: 20rpx;
				width: 100%;
				background-color: #fff;
				box-sizing: border-box;

				.item {
					padding: 10rpx 30rpx 10rpx 40rpx;
					display: flex;
					justify-content: space-between;
					align-items: center;
					width: 100%;
					font-size: 26rpx;
					border-top: 1rpx solid #f8f8f8;
					box-sizing: border-box;

					.img {
						margin-right: 20rpx;

						image {
							width: 130rpx;
							height: 130rpx;
							border-radius: 10rpx;
						}

						.package {
							width: 130rpx;
							font-size: 24rpx;
							color: red;
						}
					}

					.info {
						display: flex;
						flex-direction: column;
						justify-content: space-between;
						align-items: center;
						flex: 1;

						.name {
							margin-bottom: 10rpx;
							width: 100%;
						}

						.price {
							display: flex;
							width: 100%;

							.left {
								width: 50%;
							}

							.right {
								width: 50%;
							}
						}
					}
				}
			}

			.cell {
				margin-top: 20rpx;
				background-color: #fff;
				width: 100%;
				font-size: 26rpx;
				color: #333;

				.item1 {
					padding: 20rpx 30rpx 20rpx 20rpx;
					display: flex;
					justify-content: space-between;
					align-items: center;
					box-sizing: border-box;
					border-bottom: 1rpx solid #f8f8f8;

					.text {
						margin: 0rpx 20rpx 0rpx 0rpx;
						flex: 1;
					}

					.title1 {
						width: 200rpx;
					}

					.icon {
						display: flex;
						align-items: center;
						background-color: #6cd12d;
						color: #fff;
						border-radius: 10rpx;
						font-size: 24rpx;
					}
				}
			}

			.upload {
				margin-top: 20rpx;
				padding: 20rpx;
				background-color: #fff;
				width: 100%;
				font-size: 26rpx;
				color: #333;
				box-sizing: border-box;

				.text {
					margin-bottom: 20rpx;
				}

				.up {
					padding: 0rpx 20rpx;
					box-sizing: border-box;
				}
			}

			.btn {
				margin-top: 20rpx;
				padding: 20rpx;
				width: 100%;
				display: flex;
				align-items: center;
				flex-wrap: wrap;
				background-color: #fff;
				box-sizing: border-box;

				.item {
					margin: 0rpx 12rpx 0rpx 12rpx;
					display: flex;
					flex-direction: column;
					align-items: center;
					width: 29%;

					.img {
						image {
							width: 80rpx;
							height: 80rpx;
						}
					}

					.text {
						font-size: 24rpx;
					}
				}
			}

		}

	}

	/deep/ .u-form-item__body__left__content__label {
		font-size: 26rpx;
	}

	/deep/ .uni-input-input {
		font-size: 24rpx;
	}

	/deep/ .input-placeholder {
		font-size: 24rpx;
	}

	/deep/ .u-cell__title-text {
		font-size: 26rpx;
	}

	/deep/ .uni-textarea-textarea {
		font-size: 24rpx;
	}
</style>