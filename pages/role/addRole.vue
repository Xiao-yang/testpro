<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title :title="isEdit? '编辑' : '添加'" :showBtn="false" :showBack="true"></bc-title>
		<view class="content">
			<view class="cell">
				<view class="form">
					<view class="item bc-must-form">
						<view class="left">
							角色名称:
						</view>
						<view class="right">
							<input v-model="params.role_name" border="none" placeholder="请输入角色名称" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							角色图片:
						</view>
						<view class="right">
							<bc-uploadImage :maxCount="1" :imgList="fileList3" @uploadSuccess="afterRead" @uploadDelete="deletePic"></bc-uploadImage>
						</view>
					</view>
					<view class="item">
						<view class="left">
							备注:
						</view>
						<view class="right">
							<input v-model="params.role_note" border="none" placeholder="请输入备注" />
						</view>
					</view>
				</view>
			</view>
			<view class="btn">
				<view class="" @click="handleAdd">
					确认{{isEdit? '修改' : '添加'}}
				</view>
				<view v-if="isEdit" class="" style="background-color: #e44d44;" @click="handleDel">
					删除
				</view>
			</view>
		</view>
	</view>
</template>

<script defer>
	import config from '@/api/config.js'
	import {roleCreate,roleDetail,roleUpdate} from '@/api/role.js'
	import {
		baiduCertOcr
	} from '@/api/pay.js'
	export default {
		data() {
			return {
				changeType: 3,
 				showChange: false,
				show: false,
				defaultValue: [],
				addressValue: '',
				// 导航栏高度
				navBarHeight: 90,
				params: {
				    role_name: "",
				    role_image: "",
				    role_note: "",
				    status: 1
				},
				fileList3: [],
				fileList4: [],
				isEdit: false,
				type: '',
				ID: '',
				showType: false,
			};
		},
		onLoad(options) {
			// 编辑
			if(options.id){
				this.isEdit = true
				this.ID = options.id
				this.getDetail(this.ID)
			}
			if(options.type){
 				this.type = options.type
 			}
		},
		methods: {
			goBack() {
				uni.navigateBack({
					data: 1
				})
			},
			handleGo() {
				this.pageSkipCheck(5, false, "/pages/order/addWarehouse")
			},
			afterRead(item) {
				this.fileList3.push({
					url: item
				})
			},
			deletePic(event) {
				this.fileList3.splice(event.index, 1)
			},
			handleAdd(){
				if (this.params.role_name.trim() == '') {
					uni.$u.toast('请输入角色名称');
					return
				}
				if(this.fileList3.length > 0){
					this.params.role_image = this.fileList3[0].url
				}else{
					this.params.role_image = ''
				}
				if(this.isEdit){
					roleUpdate(this.params).then(res => {
						uni.$u.toast('修改成功!');
						setTimeout(() =>{
							uni.setStorageSync('isUpdateRole', res.role_name)
							uni.navigateBack({
								delta: 2
							})
						},200)
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				}else{
					roleCreate(this.params).then(res => {
						uni.$u.toast('新增成功!');
						setTimeout(()=>{
 							var pages = getCurrentPages();
 							var prevPage = pages[pages.length - 2]; //上一个页面
 							prevPage.$vm.sendRole(res); // sendRole是A页面自定义的方法
 							uni.navigateBack()
						},200)
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				}
			},
			handleDel(){
				uni.showModal({
					title: '提示',
					content: '确定要删除吗',
					success: (res) => {
						if (res.confirm) {
							this.params.status = -2
							this.params.role_image = this.fileList3.length > 0 ? this.fileList3[0].url : ''
							roleUpdate(this.params).then(res => {
								uni.$u.toast('删除成功!');
								setTimeout(()=>{
									uni.setStorageSync('isUpdateRole', res.role_name)
									uni.navigateBack({
										delta: 2
									})
								},200)
							}).catch(err => {
								uni.$u.toast(err.msg);
							})
						}
					}
				});
			},
			getDetail(id){
				roleDetail({role_id: id}).then(res =>{
					this.fileList3 = []
					this.params.role_name = res.role_name 
					this.params.role_image = res.role_image
					this.params.role_note = res.role_note 
					this.params.status = res.status
					this.params.role_id = res.role_id
					if(res.role_image){
						this.fileList3 = [{url: res.role_image}]
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		height: 100%;
		background-color: #f8f8f8;

		.content {
			.cell {
				padding: 0rpx 20rpx 200rpx 40rpx;
				background-color: #fff;
				box-sizing: border-box;

				/deep/ .u-textarea {
					padding: 0 !important;
				}
			}

			.btn {
				position: fixed;
				left: 50%;
				bottom: 50rpx;
				transform: translate(-50%, 0);
				padding: 0rpx 40rpx;
				width: 100%;
				box-sizing: border-box;

				view {
					margin-bottom: 20rpx;
					width: 100%;
					height: 80rpx;
					background-color: #6cd12d;
					border-radius: 10rpx;
					font-size: 26rpx;
					text-align: center;
					line-height: 80rpx;
					color: #fff;
				}
			}
			.form{
				width: 100%;
				.item{
					padding: 20rpx 0rpx;
					display: flex;
					align-items: center;
					width: 100%;
					font-size: 25rpx;
					border-bottom: 1rpx solid #eaebec;
					.left{
						width: 180rpx;
						.text{
							width: 100%;
							text-align: left;
							font-size: 20rpx;
							color: #666;
						}
					}
					.right{
						flex: 1;
						display: flex;
						input{
							flex: 1;
						}
						textarea{
							width: 100%;
							font-size: 24rpx;
						}
						.right_btn{
							position: relative;
							padding: 5rpx 10rpx;
							box-sizing: border-box;
							font-size: 24rpx;
							background-color: #6cd12d;
							color: #fff;
							.upload{
								opacity: 0;
								position: absolute;
								left: 50%;
								top: 50%;
								transform: translate(-50%,-50%)
							}
						}
					}
				}
			}
		}
		.change_box{
 			padding: 20rpx 200rpx 40rpx;
 			box-sizing: border-box;
 			width: 100%;
 			.change_item{
 				position: relative;
 				width: 100%;
 				height: 90rpx;
 				margin-bottom: 20rpx;
 				line-height: 90rpx;
 				text-align: center;
 				font-size: 26rpx;
 				border-bottom: 1rpx solid #f8f8f8;
 				.upload{
 					position: absolute;
 					left: 50%;
 					top: 50%;
 					transform: translate(-50%,-50%);
 					opacity: 0;
 				}
 			}
 		}
	}
	/deep/ .u-form-item__body__left__content__label{
		font-size: 25rpx;
	}
	/deep/ .uni-input-input{
		font-size: 24rpx;
	}
	/deep/ .input-placeholder{
		font-size: 24rpx;
	}
</style>