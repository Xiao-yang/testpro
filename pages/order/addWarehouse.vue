<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title :title="title + '仓库'" :showBtn="false" :showBack="true"></bc-title>
		<view class="content">
			<view class="cell">
				<view class="form">
					<view class="item bc-must-form">
						<view class="left">
							仓库名称:
						</view>
						<view class="right">
							<input v-model="warehouseObj.warehouse_name" border="none" placeholder="请输入仓库名称" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							仓库联系人:
						</view>
						<view class="right">
							<input v-model="warehouseObj.warehouse_contact" border="none" placeholder="请输入仓库联系人" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							仓库电话:
						</view>
						<view class="right">
							<input type="number" v-model="warehouseObj.warehouse_phone" border="none" placeholder="请输入仓库电话" />
						</view>
					</view>
					<view class="item">
						<view class="left">
							仓库地址:
						</view>
						<view class="right">
							<textarea confirmType="done" :autoHeight="true" v-model="warehouseObj.warehouse_address" border="none" placeholder="请输入仓库地址"></textarea>
						</view>
					</view>
					<view class="item">
						<view class="left">
							仓库详情:
						</view>
						<view class="right">
							<textarea confirmType="done" :autoHeight="true" v-model="warehouseObj.warehouse_info" border="none" placeholder="请输入仓库详情"></textarea>
						</view>
					</view>
					<view class="item">
						<view class="left">
							仓库图片:
						</view>
						<view class="right">
							<bc-uploadImage :maxCount="1" :imgList="fileList3" @uploadSuccess="afterRead" @uploadDelete="deletePic"></bc-uploadImage>
						</view>
					</view>
				</view>
			</view>
		    <view class="btn">
		    	<view class="" @click="handleAdd">
		    		确认{{title}}
		    	</view>
				<view v-if="title === '修改'" class="" style="background-color: #e44d44;" @click="handleDel">
					删除
				</view>
		    </view>
		</view>
	</view>
</template>

<script defer>
	import { addWarehouse, editWarehouse } from '@/api/warehouse.js'
	export default {
		data() {
			return {
				title: '添加',
				// 导航栏高度
				navBarHeight: 90,
				fileList3: [],
				warehouseObj: {
					warehouse_name: '', //仓库名称
					warehouse_address: '', //仓库地址
					warehouse_contact: '', //仓库联系人
					warehouse_image: '', //仓库图片
					warehouse_info: '', //仓库信息
					warehouse_phone: '', //仓库电话
				},
				warehouseData: {},
				isUpdate: false
			};
		},
		onLoad(options) {
			// 进货页面进来添加商品，添加成功通知进货页面刷新接口
			if(options.isUpdate){
				this.isUpdate = true
			}
			// 编辑
			if(options.Data){
				this.title = '修改'
				this.warehouseData = JSON.parse(decodeURIComponent(options.Data));
				this.warehouseObj.warehouse_name = this.warehouseData.warehouse_name || ''
				this.warehouseObj.warehouse_address = this.warehouseData.warehouse_address || ''
				this.warehouseObj.warehouse_contact = this.warehouseData.warehouse_contact || ''
				this.warehouseObj.warehouse_info = this.warehouseData.warehouse_info || ''
				this.warehouseObj.warehouse_phone = this.warehouseData.warehouse_phone || ''
				if(this.warehouseData.warehouse_image){
					this.fileList3.push({url: this.warehouseData.warehouse_image})
				}
			}
		},
		methods: {
			goBack(){
				uni.navigateBack({data: 1})
			},
			handleGo(){
				this.pageSkipCheck(5, false, "/pages/order/addWarehouse")
			},
			handleAdd(){
				if(this.warehouseObj.warehouse_name.trim() == ''){
					uni.$u.toast('请输入仓库名称');
					return 
				}
				if(this.warehouseObj.warehouse_phone.trim() !== '' && !/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.warehouseObj.warehouse_phone)){
					uni.$u.toast('请输入正确的手机号');
					return 
				}
				this.warehouseObj.warehouse_image = this.fileList3[0]?this.fileList3[0].url: ''
				
				if(this.title === '添加'){
					addWarehouse(this.warehouseObj).then(res => {
						uni.$u.toast('创建成功!');
						uni.setStorageSync('isUpdate', true)
						setTimeout(()=>{
							var pages = getCurrentPages();
							var prevPage = pages[pages.length - 2]; //上一个页面
							prevPage.$vm.sendUpdate(res); // sendValue是A页面自定义的方法
							uni.navigateBack()
						},300)
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				}else{
					this.warehouseObj.warehouse_id = this.warehouseData.warehouse_id
					this.warehouseObj.status = '1'
					editWarehouse(this.warehouseObj).then(res => {
						uni.$u.toast('修改成功!');
						uni.setStorageSync('isUpdate', true)
						setTimeout(()=>{
							var pages = getCurrentPages();
							var prevPage = pages[pages.length - 2]; //上一个页面
							prevPage.$vm.sendUpdate(res); // sendValue是A页面自定义的方法
							uni.navigateBack()
						},300)
						
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				}
			},
			afterRead(item) {
				this.fileList3.push({
					url: item
				})
			},
			deletePic(event) {
				this.fileList3.splice(event.index, 1)
			},
			handleDel(){
				uni.showModal({
					title: '提示',
					content: '确定要删除吗',
					success: (res) => {
						if (res.confirm) {
							this.warehouseData.status = '0'
							editWarehouse(this.warehouseData).then(result => {
								uni.$u.toast('删除成功!');
								setTimeout(() => {
									var pages = getCurrentPages();
									var prevPage = pages[pages.length - 2]; //上一个页面
									prevPage.$vm.sendUpdate(res); // sendValue是A页面自定义的方法
									uni.navigateBack()
								}, 300)
								if(uni.getStorageSync('warehouseInfo') && this.warehouseData.warehouse_id === uni.getStorageSync('warehouseInfo').id){
									uni.removeStorageSync('warehouseInfo')
									uni.removeStorageSync('warehouseList')
								}
								if(uni.getStorageSync('warehouseInfo1') && this.warehouseData.warehouse_id === uni.getStorageSync('warehouseInfo1').id){
									uni.removeStorageSync('warehouseInfo1')
									uni.removeStorageSync('warehouseList1')
								}
								uni.setStorageSync('isUpdate', true)
							}).catch(err => {
								uni.$u.toast(err.msg);
							})
						}
					}
				});
			},
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		height: 100%;
		background-color: #f8f8f8;
		.content{
			.cell{
				padding: 0rpx 20rpx 0rpx 40rpx;
				background-color: #fff;
				box-sizing: border-box;
				/deep/ .u-textarea {
					padding: 0 !important;
				}
			}
		    .btn{
				position: fixed;
				left: 50%;
				bottom: 50rpx;
				transform: translate(-50%,0);
				padding: 40rpx;
				width: 100%;
				box-sizing: border-box;
				view{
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
							width: 100%;
						}
						textarea{
							width: 100%;
							font-size: 24rpx;
						}
					}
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