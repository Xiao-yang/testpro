<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="身份认证" :showBack="true"></bc-title>
		<view class="content">
			<view class="title bc-musts">
				店铺名称
			</view>
			<view class="input">
				<input placeholder="请输入" border="bottom" v-model="params.shop_name"
					style="background-color: #fff;" />
			</view>
			<view class="title">
				店铺照片
			</view>
			<view class="upload">
				<view class="">
					<bc-uploadImage :maxCount="1" :imgList="imgList1" @uploadSuccess="afterRead1" @uploadDelete="deletePic1"></bc-uploadImage>
				</view>
			</view>
			<view class="title bc-musts">
				营业执照
			</view>
			<view class="upload">
				<view class="">
					<bc-uploadImage :maxCount="1" :imgList="imgList2" @uploadSuccess="afterRead2" @uploadDelete="deletePic2"></bc-uploadImage>
				</view>
			</view>
			<view class="title bc-musts">
				单位名称
			</view>
			<view class="input">
				<input placeholder="请输入" border="bottom" v-model="params.company_name"
					style="background-color: #fff;" />
			</view>
			<view class="title bc-musts">
				法定代表人或经营者姓名
			</view>
			<view class="input">
				<input placeholder="请输入" border="bottom" v-model="params.contact_name"
					style="background-color: #fff;" />
			</view>
			<view class="title bc-musts">
				法定代表人或经营者手机号
			</view>
			<view class="input">
				<input placeholder="请输入" border="bottom" v-model="params.contact_phone"
					style="background-color: #fff;" />
			</view>
			<view class="title bc-musts">
				请选择单位或经营场所的所在区域
			</view>
			<view class="input" @click="handleShow(1)">
				<input disabled placeholder="请选择" border="bottom" v-model="city"
					style="background-color: #fff; pointer-events: none;" />
			</view>
			<view class="title bc-musts">
				单位或经营场所的详细地址
			</view>
			<view class="input">
				<input placeholder="请输入" border="bottom" v-model="params.address"
					style="background-color: #fff;" />
			</view>
		</view>
		<view class="btn">
			<view class="" @click="handleCommit">
				修改
			</view>
		</view>
		<bc-area :level="3" v-model="showArea" @confirm="confirm" :default-value="defaultValue"></bc-area>
 	</view>
</template>

<script>
	import {
		mallEntryApplyDetail,
		mallEntryApplyUpdate
	} from "@/api/mall.js"
	import config from '@/api/config.js'
	import {
		baiduCertOcr
	} from '@/api/pay.js'
	export default {
		data() {
			return {
				params:{
				    shop_name: "",
					contact_name: "",
					contact_phone: "",
					shop_image: "",
					company_name: "",
					province: "",
					city: "",
					district: "",
					address: "",
					license_image: ""
				},
				city: '',
				showArea: false,
				defaultValue: [],
				imgList1: [],
				imgList2: [],
			}
		},
		created() {
			this.getDetail()
		},
		methods: {
			handleCommit(){
				if (this.params.shop_name.trim() == '') {
					uni.$u.toast('请输入店铺名称');
					return
				}
				if (this.imgList2.length <= 0) {
					uni.$u.toast('请上传营业执照');
					return
				}
				if (this.params.company_name.trim() == '') {
					uni.$u.toast('请输入单位名称');
					return
				}
				if (this.params.contact_name.trim() == '') {
					uni.$u.toast('请输入法定代表人或经营者姓名');
					return
				}
				if (this.params.contact_phone.trim() == '') {
					uni.$u.toast('请输入手机号');
					return
				}
				if (!/^(?:(?:\+|00)86)?1[3-9]\d{9}$/.test(this.params.contact_phone)) {
					uni.$u.toast('请输入正确的手机号');
					return
				}
				if (this.params.province.trim() == '') {
					uni.$u.toast('请选择单位或经营场所的所在区域');
					return
				}
				if (this.params.address.trim() == '') {
					uni.$u.toast('请输入单位或经营场所的详细地址');
					return
				}
				if(this.imgList1.length > 0){
					this.params.shop_image = this.imgList1[0].url
				}else{
					this.params.shop_image = ''
				}
				if(this.imgList2.length > 0){
					this.params.license_image = this.imgList2[0].url
				}
				mallEntryApplyUpdate(this.params).then(res => {
					uni.$u.toast('修改成功!');
					this.getDetail()
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleShow(index){
				this.showArea = true
			},
			confirm(val) {
				this.city = val[0].name + val[1].name + val[2].name
				this.params.province = val[0].name
				this.params.city = val[1].name
				this.params.district = val[2].name
				this.showArea = false
			},
			afterRead1(item) {
				this.imgList1.push({
 					url: item
 				})
			},
			deletePic1(event) {
				this.imgList1.splice(event.index, 1)
			},
			afterRead2(item) {
				this.imgList2.push({
 					url: item
 				})
 				uni.showLoading({
 					title: '识别中'
 				});
 				this.getImgInfo(item)
			},
			deletePic2(event) {
				this.imgList2.splice(event.index, 1)
			},
			getImgInfo(url){
				baiduCertOcr({
					image: url,
					image_type: 3
				}).then(res =>{
					this.$nextTick(() =>{
						uni.hideLoading();
					})
					if(res.error_msg){
						uni.$u.toast('营业执照识别失败，请重新上传')
					}else{
						this.params.company_name = res.单位名称 ? res.单位名称 : ''
						this.params.contact_name = res.法人 ? res.法人 : ''
						this.params.address = res.地址 ? res.地址 : ''
					}
				}).catch(err =>{
					uni.$u.toast(err.msg)
					this.$nextTick(() =>{
						uni.hideLoading();
					})
				})
			},
			getDetail(){
				mallEntryApplyDetail().then(res =>{
				    if(res.id){
						this.params.shop_name = res.shop_name 
						this.params.contact_name = res.contact_name 
						this.params.contact_phone = res.contact_phone 
						this.params.shop_image = res.shop_image 
						this.params.company_name = res.company_name 
						this.params.province = res.province 
						this.params.city = res.city 
						this.params.district = res.district 
						this.params.address = res.address 
						this.params.license_image = res.license_image 
						this.city = res.province + res.city + res.district
						
						if(res.shop_image){
							this.imgList1= [{url: res.shop_image}]
						}
						if(res.license_image){
							this.imgList2= [{url: res.license_image}]
						}
					}
				}).catch(err =>{
					uni.$u.toast(err.msg)
				})
			}
		}
	}
</script>
<style>
	page{
		background-color: #f6f7f9;
	}
</style>
<style lang="scss" scoped>
.box{
	.content {
		padding: 20rpx 40rpx 100rpx 40rpx;
		color: #333;
		font-size: 30rpx;
		box-sizing: border-box;
	
		/deep/ .u-upload__button {
			background-color: #fff;
		}
	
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
				font-size: 24rpx;
				color: #b7b7b7;
			}
		}
	
		.input {
			padding: 10rpx 0rpx 40rpx 0rpx;
			box-sizing: border-box;
	
			.tip {
				padding: 10rpx 0rpx 0rpx 0rpx;
				font-size: 24rpx;
				color: #b7b7b7;
				box-sizing: border-box;
			}
			input{
				height: 75rpx;
				padding: 0rpx 20rpx;
				box-sizing: border-box;
				font-size: 24rpx;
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
	
		view {
			margin: 0 auto;
			margin-top: 20rpx;
			width: 90%;
			height: 80rpx;
			line-height: 80rpx;
			text-align: center;
			background-color: #00a0ac;
			color: #fff;
			font-size: 26rpx;
		}
	}
}
</style>
