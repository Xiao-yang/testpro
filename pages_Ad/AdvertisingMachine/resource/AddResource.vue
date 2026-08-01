<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="addStream">
		<bc-title title="新增资源" :showBack="true"></bc-title>
		<view class="item">
			<view class="item_left">
				资源名称：
			</view>
			<view class="item_right">
				<input class="uni-input" v-model.trim="param.resource_name" maxlength="100" placeholder="请输入资源名称" />
			</view>
		</view>
		<view class="item">
			<view class="item_left">
				优先级：
			</view>
			<view class="item_right">
				<input class="uni-input" v-model.trim="param.priority" type="numeric" placeholder="请输入优先级" />
			</view>
		</view>
		<view class="item">
			<view class="item_left">
				资源信息：
			</view>
			<view class="item_right">
				<textarea style="width: 100%;" maxlength="100" v-model.trim="param.resource_info" auto-height placeholder="请输入资源信息"/>
			</view>
		</view>
		<view class="item">
			<view class="item_left">
				资源类型：
			</view>
			<view class="item_right">
				<picker @change="bindPickerChange" :value="playModeValue" :range="playModeNameList">
					<view class="item_right_text">{{playModeList[playModeValue].text}}</view>
				</picker>
			</view>
		</view>
		<view class="item" style="align-items: center;">
			<view class="item_left">
				资源：
			</view>
			<view class="item_right">
				<input v-if="param.resource_type == 5" class="uni-input" v-model.trim="param.resource_url" maxlength="100"  placeholder="请输入资源URL" />
				<u-upload
					v-else-if="param.resource_type == 1"
					:accept="accept"
					:fileList="fileList3"
					@afterRead="afterRead"
					@delete="deletePic"
					name="资源URL"
					multiple
					:maxCount="1"
					:previewFullImage="true"
				></u-upload>
				<bc-video class="flex-right"  v-else-if="param.resource_type == 2" :maxCount="1" :videoList="fileList3" @handleSus="uploadVideoSuccess" @handleDel="uploadVideoDelete"></bc-video>
				<view v-else class="item_right_text">暂不支持该类型资源上传</view>
			</view>
		</view>
<!-- 		<view class="item" v-if="fileList3.length != 0 && param.resource_type == 2">
			<view class="item_right">
				<view class="look item_right_text" @click="goLookresource">
					查看资源
				</view>
			</view>
		</view> -->
		<view class="item" v-if="fileList3.length != 0 && param.resource_type == 3">
			<view class="item_right">
				<audio style="text-align: left" :src="current.src" :poster="current.poster" :name="current.name" :author="current.author" :action="audioAction" controls></audio>
			</view>
		</view>
		<view class="item" v-if="param.resource_url !== '' && (param.resource_type == 4 || param.resource_type == 6)">
			<view class="item_right">
				<input class="uni-input" v-model.trim="param.resource_url" maxlength="100" :disabled="true" placeholder="请输入资源URL" />
			</view>
		</view>
		<view class="item">
			<view class="item_left">
				标签：
			</view>
			<view class="item_right">
				<button type="default" size="mini" @click="toggle('bottom')">选择</button>
			</view>
		</view>
		<view class="item" style="align-items: center;" v-if="activeTagList.length > 0">
			<view class="item_left">
				已选标签：
			</view>
			<view class="item_right">
				<block v-for="(i,tagIndex) in activeTagList" :key="i.tag_id">
					<text class="item_right_text">{{i.tag_name}}</text>
					<text class="item_right_text" v-if="tagIndex !== activeTagList.length - 1">、</text>
				</block>
			</view>
		</view>
		<!-- 新增按钮 -->
		<view class="btn">
			<view class="" @click="goSave">
				保存
			</view>
		</view>
		<u-popup :show="isShowPopup" mode="bottom" :closeOnClickOverlay="false">
		    <view class="popup-content">
		    	<view class="fixed_header" >
		    		<view class="fixed_header_text">
		    			<view class="cancel" @click="handlePopuptagCancel">取消</view>
		    			<view class="determine" @click="handlePopuptagSub">确定</view>
		    		</view>
		    	</view>
		    	<checkbox-group @change="checkboxChange" class="popuh-content" style="margin-top: 80rpx;">
		    		<label class="uni-list-cell" v-for="(item,index) in tagList" :key="item.tag_id">
		    			<view>
		    				<checkbox color="#6cd12d" :value="item.tag_id.toString()" :checked="param.tag_list.includes(item.tag_id)" />
		    			</view>
		    			<view class="text">{{item.tag_name}}</view>
		    		</label>
		    	</checkbox-group>
		    </view>
		</u-popup>
		<!-- <uni-popup ref="popup" background-color="#fff" :mask-click="false">
			<view class="popup-content">
				<view class="fixed_header" >
					<view class="fixed_header_text">
						<view class="cancel" @click="handlePopuptagCancel">取消</view>
						<view class="determine" @click="handlePopuptagSub">确定</view>
					</view>
				</view>
				<checkbox-group @change="checkboxChange" style="margin-top: 45rpx;">
					<label class="uni-list-cell" v-for="(item,index) in tagList" :key="item.tag_id">
						<view>
							<checkbox :value="item.tag_id" :checked="param.tag_list.includes(item.tag_id)" />
						</view>
						<view class="text">{{item.tag_name}}</view>
					</label>
				</checkbox-group>
			</view>
		</uni-popup> -->
		<u-modal :show="isShowModal" width="90vw" closeOnClickOverlay :showConfirmButton='false' @close="confirm">
			<video v-if="fileList3[0]" id="myVideo" :src="fileList3[0].url" controls></video>
		</u-modal>
	</view>
</template>

<script>
	import { AdtagList, AdResourceCreate,AdResourceUpdate} from '@/api/advertisingMachine.js'
	export default {
		data(){
			return{
				param:{
					company_id: uni.getStorageSync('userInfo').user_company_id,
					resource_name: "",
					resource_type: 5,
					resource_url: "",
					resource_info: "",
					status: 1,
					priority: 0,
					tag_list: []
				},
				current: {
					poster: 'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/music-a.png',
					name: '音频',
					author: '音频/MP3',
					src: '',
				},
				audioAction: {
					method: 'pause'
				},
				playModeNameList:['图片','视频','音频','文件','链接','文本'],
				playModeValue:4,
				playModeList:[
					{
				     value: 1,
				     text: '图片'
				   },
				   {
				     value: 2,
				     text: '视频'
				   },
				   {
				     value: 3,
				     text: '音频'
				   },
				   {
				     value: 4,
				     text: '文件'
				   },
				   {
				     value: 5,
				     text: '链接'
				   },
				   {
				     value: 6,
				     text: '文本'
				   }
				],
				tagList:[],
				activeTagList:[],//已选标签
				accept:'',
				Editdata:{},
				fileList3:[],
				isShowModal:false,
				isEdit:false,
				isShowPopup:false,
				first:true,
			}
		},
		onLoad(options) {
			this.getAdtagList();
			if(options.item){
				uni.setNavigationBarTitle({
				　　title:'编辑资源'
				})
				let data = JSON.parse(options.item)
				this.Editdata = data
				this.isEdit = true
			}
		},
		watch:{
			'param.resource_type'(newValue,oldValue){
				console.log('oldValue',oldValue,newValue);
				console.log('this.first',this.first);
				if(!this.first){
					console.log('进来了');
					this.param.resource_url = '';
					this.fileList3 = [];
				}else{
					this.first = false;
				}
				// 执行其他逻辑，比如根据新值请求数据等
				if (newValue == 1) {
				  this.accept = 'image';
				}
				if (newValue == 2) {
				  this.accept = 'video';
				}
				if (newValue == 3) {
				  this.accept = 'media';
				}
				if (newValue == 4) {
				  this.accept = 'all';
				}
				if (newValue == 6) {
				  this.accept = 'all'; // 允许上传文本文件
				}
			}
		},
		
		methods:{
			bindPickerChange(e){
				this.param.resource_type = this.playModeList[e.detail.value].value
				this.playModeValue = e.detail.value
				console.log(this.param.resource_type);
			},
			getAdPlayDetail(res){
				console.log(res);
				this.param.resource_name = res.resource_name;
				this.param.resource_type = Number(res.resource_type);
				this.param.resource_info = res.resource_info;
				this.param.priority = res.priority;		
				this.param.resource_url = res.resource_url;
				// 1111
				this.playModeValue = Number(res.resource_type) -1;
				this.activeTagList = []
				this.param.tag_list  = res.tag_list.map(i=>parseInt(i.tag_id))
				this.$nextTick(()=>{
					this.tagList.forEach(item => {
						if (this.param.tag_list.includes(item.tag_id)) {
							this.activeTagList.push(item);
						}
					});
					
					if(this.param.resource_type != 5){
						this.fileList3 = [
							{
								url:res.resource_url
							}
						]
					}
					if(this.param.resource_type == 3){
						this.current.src = res.resource_url
					}
				})
			},
			getAdtagList(){
				let obj = {
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 200000,
					company_id: uni.getStorageSync('userInfo').user_company_id,
					keyword: "",
					status: 1
				}
				AdtagList(obj).then((res)=>{
					console.log('标签res',res);
					this.tagList = res.list;
					if(this.isEdit){
						this.getAdPlayDetail(this.Editdata)
					}
				}).catch((err)=>{
					uni.showToast({
						icon:'none',
						title:err.msg
					})
				})
			},
			// ---------------
			toggle(type){
				// open 方法传入参数 等同在 uni-popup 组件上绑定 type属性
				// this.$refs.popup.open(type)
				this.isShowPopup = true;
			},
			checkboxChange (e) {
				this.param.tag_list = e.detail.value.map(i=>parseInt(i, 10))
				this.activeTagList = []
				this.tagList.forEach(item => {
					if (this.param.tag_list.includes(item.tag_id)) {
						this.activeTagList.push(item);
					}
				});
			},
			handlePopuptagCancel(){
				this.param.tag_list = []
				this.activeTagList = []
				this.isShowPopup = false
			},
			handlePopuptagSub(){
				this.isShowPopup = false
				console.log(this.param);
			},
			// 图片上传成功
			// afterRead(item) {
			// 	console.log('呜呜呜呜',item);
			// 	this.fileList3.push({
			// 		url: item
			// 	})
			// },

			afterRead(e){
				console.log(e);
				let imgurl = e.file[0].url
				console.log('img',imgurl);
				if(this.param.resource_type == 3){
					if (!imgurl.endsWith('.mp3')) { // 检查文件 URL 后缀是否为 .mp3
						uni.showToast({
							icon:'none',
							title:'只能上传MP3音频模式'
						})
						return ;
					}
				}
				uni.showLoading({
					mask:true
				})
				uni.uploadFile({
					url: 'https://erp.tevv.com.cn/api/upload_file/', // 仅为示例，非真实的接口地址
					filePath: imgurl,
					header: {
						Token: uni.getStorageSync('auth_token')
					},
					name: "file",
					formData: {
						user: "test"
					},
					success: (res) => {
						console.log(res);
						this.$nextTick(() => {
							uni.hideLoading();
						})
						const data = JSON.parse(res.data);
						this.fileList3 = [
							{
								url:data.data.image_url
							}
						]
						if(this.param.resource_type == 3){
							this.current.src = data.data.image_url
						}
					},
					fail: (err) => {
						console.log(err);
						this.$nextTick(() => {
							uni.hideLoading();
						})
						uni.$u.toast('上传失败，请重试')
					}
				});
			},
			deletePic(e){
				console.log('删除',e);
				this.fileList3 = []
			},
			// 上传视频
			uploadVideoSuccess(item){
				this.fileList3.push({
					url: item
				})
			},
			uploadVideoDelete(item){
				this.fileList3.splice(item, 1)
			},
			goLookresource(){
				this.isShowModal = true;
				console.log('111');
			},
			confirm(){
				this.isShowModal = false;
			},
			goSave(){
				if(this.param.resource_name === ''){
					uni.showToast({
						title: '请输入资源名称',
						icon: 'none'
					})
					return
				}
				if(this.param.resource_type != 5){
					if(this.fileList3.length === 0){
						uni.showToast({
							title: '请选择资源URL',
							icon: 'none'
						})
						return
					}
					this.param.resource_url = this.fileList3[0].url;
				}else{
					if(this.param.resource_url === ''){
						uni.showToast({
							title: '请输入资源URL',
							icon: 'none'
						})
						return
					}
				}
				if(this.param.priority === ''){
					uni.showToast({
						title: '请输入优先级',
						icon: 'none'
					})
					return
				}
				this.param.priority = parseInt(this.param.priority)
				if(this.isEdit){
					this.param.resource_id = this.Editdata.resource_id
					AdResourceUpdate(this.param).then((res)=>{
						uni.showToast({
							title: '编辑成功',
							icon: 'none'
						})
						setTimeout(()=>{
							uni.redirectTo({
								url: './List'
							})
						},500)
					}).catch((err)=>{
						uni.showToast({
							icon:'none',
							title:err.msg
						})
					})
				}else{
					AdResourceCreate(this.param).then((res)=>{
						uni.showToast({
							title: '新增成功',
							icon: 'none'
						})
						setTimeout(()=>{
							uni.redirectTo({
								url: './List'
							})
						},500)
					}).catch((err)=>{
						uni.showToast({
							icon:'none',
							title:err.msg
						})
					})
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	::v-deep .uni-file-picker__container{
		justify-content: flex-end;
	}
	::v-deep .uni-select{
		border: none;
	}
	::v-deep .icon-add{
		width: 20px;
		height: 2px;
	}
	::v-deep .u-upload__wrap{
		justify-content: flex-end;
	}
	::v-deep .u-upload__deletable{
		z-index: 1;
	}
	.addStream{
		min-height: 100vh;
		background-color: #f8f8f8;
		padding-bottom: 100rpx;
		.item{
			display: flex;
			margin-top: 2rpx;
			background-color: #fff;
			padding: 20rpx;
			.item_left{
				color: #666;
				white-space: nowrap;
				font-size: 26rpx;
			}
			.item_right{
				flex: 1;
				text-align: right;
				align-items: center;
				.uni-input{
					text-align: right;
				}
				.item_button{
					
				}
				.look{
					color: #6cd12d;
				}
			}
		}
		.item_uploat{
			height: auto;
			align-items: center;
		}
	}
	.popup-content{
		height: 50vh;
		padding: 20rpx;
		// margin-top: 20rpx;
		position: relative;
		.fixed_header{
			position: absolute;
			top: 0;
			left: 0;
			height: 80rpx;
			width: 100%;
			background-color: #fff;
			z-index: 99;
			padding: 20rpx;
			.fixed_header_text{
				display: flex;
				justify-content: space-between;
				font-size: 25rpx;
				.cancel{
					color: #666;
				}
				.determine{
					color: #6cd12d;
				}
			}
		}
		.popuh-content{
			overflow-y: scroll;
			height: calc(50vh - 80rpx)
		}
		.header_text{
			padding-left: 60rpx;
		}
		.uni-list-cell{
			display: flex;
			align-items: center;
			padding-bottom: 20rpx;
			margin-bottom: 20rpx;
			border-bottom: 1rpx solid #d4d4d4;
			.text{
				display: inline-block;
				white-space: nowrap;
				width: 100%;
				overflow: hidden;
				text-overflow:ellipsis;
				font-size: 25rpx;
			}
			.cell_right{
				display: flex;
				align-items: center;
				flex: 1;
				min-width: 0;
				.right_image{
					width: 80rpx;
					height: 80rpx;
					margin-right: 10rpx;
					image{
						width: 100%;
						height: 100%;
					}
				}
				.right_text{
					font-size: 28rpx;
					flex: 1;
					min-width: 0;
					.text_item{
						display: flex;
						color: #666;
					}
				}
			}
		}
	}
	.flex-right{
		display: flex;
		justify-content: flex-end;
	}
	.item_right_text{
		font-size: 25rpx;
	}
	.btn{
		position: fixed;
		left: 0;
		bottom: 0;
		width: 100%;
		height: 120rpx;
		background-color: #fff;
		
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
</style>