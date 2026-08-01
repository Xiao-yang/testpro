<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title :title="isEdit ? '编辑作品' : '添加作品'" :showBtn="false" :showBack="true"></bc-title>
		<view class="content">
			<view class="cell">
				<view class="form">
					<view class="item bc-must-form" v-if="!isEdit">
						<view class="left">
							类型:
						</view>
						<view class="right">
							<u-radio-group
							    v-model="params.short_type">
								<u-radio style="margin-right: 40rpx;" activeColor="#00a0ac" :name="1" label="短视频"></u-radio>
								<u-radio activeColor="#00a0ac" :name="2" label="文章"></u-radio>
							</u-radio-group>
						</view>
					</view>
					<view class="item bc-must-form">
						<view class="left">
							标签:
						</view>
						<view class="right" @click="showType = true">
							<textarea disabled style="pointer-events: none;" :autoHeight="true" border="none" v-model="classfiy" placeholder="请选择标签"></textarea>
						</view>
					</view>
					<view class="item bc-must-form">
						<view class="left">
							标题:
						</view>
						<view class="right">
							<textarea :maxlength="params.short_type === 1 ? 100 : 300" :autoHeight="true" border="none" v-model="params.title" placeholder="请输入标题"></textarea>
						</view>
					</view>
					<view class="item">
 						<view class="left">
 							描述:
 						</view>
 						<view class="right">
							<textarea :maxlength="params.short_type === 1 ? 150 : 1000000" :autoHeight="true" border="none" v-model="params.video_note" placeholder="请输入描述"></textarea>
 						</view>
 					</view>
					<view class="item" v-if="params.short_type === 1">
						<view class="left bc-must-form">
							封面:
						</view>
						<view class="right">
							<bc-uploadImage :maxCount="1" :imgList="fileList3" @uploadSuccess="uploadImageSuccess" @uploadDelete="uploadImageDelete"></bc-uploadImage>
						</view>
					</view>
					<view class="item bc-must-form" v-if="params.short_type === 1">
						<view class="left">
							视频:
						</view>
						<view class="right">
							<bc-video :durationTime="600" :maxCount="1" :videoList="fileList4" @handleSus="uploadVideoSuccess" @handleDel="uploadVideoDelete"></bc-video>
							<!-- <text style="font-size: 26rpx;color: #666;">最多上传60秒视频</text> -->
						</view>
					</view>
					<view class="item" v-if="params.short_type === 2">
						<view class="left bc-must-form">
							文章配图:
						</view>
						<view class="right">
							<bc-uploadImage :multiple="true" :maxCount="9" :imgList="fileList5" @uploadSuccess="uploadImageSuccess1" @uploadDelete="uploadImageDelete1"></bc-uploadImage>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="btn">
			<view class="" @click="handleAdd">
				确认{{isEdit? '修改' : '添加'}}
			</view>
		</view>
		<bc-picker cancelText="取消" keyName="title"
			@cancel="showType = false" @confirm="handleConfirm" :show="showType" :columns="columnsType"
			@close="showType = false"></bc-picker>
	</view>
</template>

<script defer>
	import { shortVideoListDetail, shortVideoListUpdate, shortVideoListCreate, shortVideoClassificationList } from '@/api/advertisement.js'
	import { aliVerify } from '@/api/user.js'
	export default {
		data() {
			return {
				showType: false,
				columnsType: [],
				params: {
					short_type: 1, // 1 视频 2 文章
					img_list: [],
					video_url: "",
					video_image: "",
					video_note: "",
					title: "",
					goods: [],
					coupon: [],					
					priority: "1",
					classification_id: ''
				},
				fileList3: [],
				fileList4: [],
				fileList5: [],
				isEdit: '',
				classfiy: ''
			};
		},
		onLoad(options) {
			this.isEdit = options.id ? options.id : ''
			this.handleGetTab()
			if(this.isEdit){
				this.getDetail()
			}
		},
		methods: {
			handleAdd(){
				if (!this.params.classification_id) {
					uni.$u.toast('请选择标签');
					return
				}
				if (this.params.title.trim() == '') {
					uni.$u.toast('请输入标题');
					return
				}
				// if (this.params.video_note.trim() == '') {
				// 	uni.$u.toast('请输入描述');
				// 	return
				// }
				if (this.params.short_type === 1 && this.fileList3.length <= 0) {
					uni.$u.toast('请上传视频封面');
					return
				}
				if (this.params.short_type === 1 && this.fileList4.length <= 0) {
					uni.$u.toast('请上传视频');
					return
				}
				if (this.params.short_type === 2 && this.fileList5.length <= 0) {
					uni.$u.toast('请上传文章配图');
					return
				}
				if(this.fileList3.length > 0){
 					this.params.video_image = this.fileList3[0].url
 				}else{
					this.params.video_image = ''
				}
				if(this.fileList4.length > 0){
					this.params.video_url = this.fileList4[0].url
				}else{
					this.params.video_url = ''
				}
				if(this.fileList5.length > 0){
					this.params.img_list = this.fileList5.map(item => item.url)
				}else{
					this.params.img_list = []
				}
				aliVerify({
					user_id: 0,
					text: Object.values(this.params).join(''),
					img_url: "",
					requests_type: 0
				}).then(res =>{
					if(this.isEdit){
						this.params.video_id = this.isEdit
						shortVideoListUpdate(this.params).then(res => {
							uni.$u.toast('修改成功!');
							setTimeout(()=>{
								var pages = getCurrentPages();
								var prevPage = pages[pages.length - 2]; //上一个页面
								prevPage.$vm.sendShortVideoValue(res); // sendShortVideoValue是A页面自定义的方法
								uni.navigateBack()
							},200)
						}).catch(err => {
							uni.$u.toast(err.msg);
						})
					}else{
						this.params.company_id = Number(uni.getStorageSync('userInfo').user_company_id)
						shortVideoListCreate(this.params).then(res => {
							uni.$u.toast('新增成功!');
							setTimeout(()=>{
								var pages = getCurrentPages();
								var prevPage = pages[pages.length - 2]; //上一个页面
								prevPage.$vm.sendShortVideoValue(res); // sendShortVideoValue是A页面自定义的方法
								uni.navigateBack()
							},200)
						}).catch(err => {
							uni.$u.toast(err.msg);
						})
					}
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
			uploadImageSuccess(item) {
				this.fileList3.push({
					url: item
				})
			},
			uploadImageDelete(event) {
				this.fileList3.splice(event.index, 1)
			},
			uploadImageSuccess1(item) {
				this.fileList5.push({
					url: item
				})
			},
			uploadImageDelete1(event) {
				this.fileList5.splice(event.index, 1)
			},
			uploadVideoSuccess(item){
				this.fileList4.push({
					url: item
				})
			},
			uploadVideoDelete(item){
				this.fileList4.splice(item, 1)
			},
			getDetail(){
				shortVideoListDetail({video_id: this.isEdit}).then(res =>{
					this.params.title = res.title
					this.params.video_note = res.video_note
					this.params.video_image = res.video_image
					this.params.video_url = res.video_url
					this.params.short_type = res.short_type
					this.params.classification_id = res.classification_id
					this.classfiy = res.classification_name
					
					if(res.video_image){
						this.fileList3 = [{url : res.video_image}]
					}
					if(res.video_url){
						this.fileList4 = [{url : res.video_url}]
					}
					if(res.img_list && res.img_list.length > 0){
						this.fileList5 = res.img_list.map(item =>{
							return {
								url: item
							}
						})
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleConfirm(e,index){
				this.classfiy = e.title
				this.params.classification_id = e.id
				this.showType = false
			},
			handleGetTab(){
				shortVideoClassificationList({
					hide_status: 1,
					desc: '111',
					order_by: 'priority',
					page: 1,
					size: 10000
				}).then(res=>{
					this.columnsType = res.list
				}).catch(err =>{
					uni.$u.toast(err.msg);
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
						position: relative;
						flex: 1;
						input{
							flex: 1;
							font-size: 24rpx;
						}
						textarea{
							width: 100%;
							font-size: 24rpx;
						}
					}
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