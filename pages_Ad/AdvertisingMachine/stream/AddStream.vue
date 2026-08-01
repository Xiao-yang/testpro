<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="addStream">
		<bc-title title="新增广告流" :showBack="true"></bc-title>
		<view class="item">
			<view class="item_left">
				列表名称：
			</view>
			<view class="item_right">
				<input class="uni-input" v-model.trim="param.name" maxlength="100" placeholder="请输入播放列表名称" />
			</view>
		</view>
		<view class="item">
			<view class="item_left">
				播放时长：
			</view>
			<view class="item_right">
				<input class="uni-input" v-model.trim="param.total_time" type="numeric" placeholder="请输入播放时长(秒)" />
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
				播放模式：
			</view>
			<view class="item_right">
				<picker @change="bindPickerChange" :value="playModeValue" :range="playModeNameList">
					<view class="item_right_text">{{playModeList[playModeValue].text}}</view>
				</picker>
			</view>
			
		</view>
		<view class="item">
			<view class="item_left">
				是否默认：
			</view>
			<view class="item_right">
				<radio-group @change="radioChange">
					<label class="radio"><radio activeBackgroundColor="#6cd12d" value="0" :checked="param.is_default === 0" />否</label>
					<label class="radio"><radio activeBackgroundColor="#6cd12d" value="1" :checked="param.is_default === 1" />是</label>
				</radio-group>
			</view>
		</view>

		<view class="item" style="align-items: center;">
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
		<view class="item"  style="align-items: center;">
			<view class="item_left">
				播放列表：
			</view>
			<view class="item_right">
				<button type="default" size="mini" @click="toggleStream('bottom')">选择</button>
			</view>
		</view>
		<view class="item" style="align-items: center;" v-if="activeStreamList.length > 0">
			<view class="item_left">
				已选列表：
			</view>
			<view class="item_right">
				<view v-for="(ite,StrIndex) in activeStreamList" :key="ite.stream_ad_id">
					<text style="font-size: 28rpx;color: #999;">{{ite.name}}({{ite.play_time}}秒)</text>
				</view>
			</view>
		</view>
		<view class="item item_uploat">
			<view class="item_left">
				播放列表图片：
			</view>
			<view class="item_right">
				<!-- <bc-uploadImage :multiple="true" :maxCount="1" :imgList="fileList3" @uploadSuccess="afterRead" @uploadDelete="deletePic"></bc-uploadImage> -->
				<u-upload
					:fileList="fileList3"
					@afterRead="afterRead"
					@delete="deletePic"
					name="3"
					multiple
					:maxCount="1"
					:previewFullImage="true"
				></u-upload>
			</view>
		</view>
		<!-- 新增按钮 -->
		<view class="btn">
			<view class="" @click="goSave">
				保存
			</view>
		</view>
		<!-- 标签 -->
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
		<!-- 播放列表 -->
		<u-popup :show="isShowStreamPopup" mode="bottom"  :closeOnClickOverlay="false">
		    <view class="popup-content">
		    	<view class="fixed_header" >
		    		<view class="fixed_header_text">
		    			<view class="cancel" @click="handlePopupStreamCancel">取消</view>
		    			<view class="determine" @click="handlePopupStreamSub">确定</view>
		    		</view>
		    	</view>
		    	<checkbox-group  @change="ChangestreamActive" class="popuh-content" style="margin-top: 80rpx;">
		    		<label  v-for="(item,index) in streamList" :key="item.stream_ad_id">
		    			<view class="header_text">
		    				{{item.name}}
		    			</view>
		    			<view class="uni-list-cell">
		    				<view>
		    					<checkbox color="#6cd12d" :value="item.stream_ad_id.toString()" :checked="param.play_list.includes(item.stream_ad_id)" />
		    				</view>
		    				<view class="cell_right">
		    					<view class="right_image">
		    						<image v-if="item.image" :src="item.image" mode=""></image>
		    						<image v-else src="../../../static/images/status/noimg.png" mode=""></image>
		    					</view>
		    					<view class="right_text">
		    						<view class="text_item">
		    							<view class="">播放时长：</view>
		    							<view class="">{{item.play_time}}秒</view>
		    						</view>
		    						<view class="text_item">
		    							<view class="">资源名称：</view>
		    							<view class="">{{item.resource_info.resource_name}}</view>
		    						</view>
		    						<view class="text_item">
		    							<view class="">标签名称：</view>
		    							<view v-for="(i,tagIndex) in item.tag_list" :key="i.tag_id">
		    								<text >{{i.tag_name}}</text>
		    								<text v-if="tagIndex !== item.tag_list.length - 1">、</text>
		    							</view>
		    						</view>
		    					</view>
		    				</view>
		    			</view>
		    			
		    		</label>
		    	</checkbox-group>
		    </view>
		</u-popup>
	</view>
</template>

<script>
	import { AdtagList,streamAdList,AdPlayCreate,AdPlayDetail,AdPlayUpdate } from '@/api/advertisingMachine.js'
	export default {
		data(){
			return{
				param:{
					 company_id: '',
					 name: "",
					 image: "",
					 tag_list: [],
					 total_time: 1,
					 play_mode: 1,
					 play_list: [],
					 is_default: 0,
					 status: 1,
					 priority: 1
				},
				tagList:[],
				activeTagList:[],//已选标签
				streamList:[],
				activeStreamList:[],//已选播放列表
				fileList3: [],//图片列表
				playModeList:[
					{
						value:1,
						text:'顺序播放'
					},
					{
						value:2,
						text:'随机播放'
					},
					{
						value:3,
						text:'循环播放'
					},
				],
				playModeNameList:['顺序播放','随机播放','循环播放'],
				playModeValue:0,
				EditId:'',
				isShowStreamPopup:false,
				isShowPopup:false,
			}
		},
		onLoad(options) {
			if(options.EditId){
				 uni.setNavigationBarTitle({
				 　　title:'编辑广告流'
				 })
			}
			this.getAdtagList();
			this.getStreamAdList(options.EditId);
		},
		methods:{
			bindPickerChange(e){
				this.param.play_mode = this.playModeList[e.detail.value].value
				this.playModeValue = e.detail.value
				console.log(this.param.play_mode);
			},
			getAdPlayDetail(){
				AdPlayDetail({play_list_id:this.EditId}).then((res)=>{
					console.log('编辑数据',res);
					this.param.name = res.name;
					this.param.image = res.image;
					this.param.total_time = res.total_time;
					this.param.play_mode = Number(res.play_mode);
					this.playModeValue = Number(res.play_mode) - 1;
					this.param.is_default = res.is_default;
					this.param.play_list = res.adv_list.map(i=>parseInt(i.stream_ad_id))
					this.activeStreamList = []
					this.fileList3 = [
						{
							'url':res.image
						}
					]
					// 1111
					this.activeTagList = []
					this.param.tag_list  = res.tag_list.map(i=>parseInt(i.tag_id))
					this.$nextTick(()=>{
						this.streamList.forEach(item => {
							if (this.param.play_list.includes(item.stream_ad_id)) {
								this.activeStreamList.push(item);
							}
						});
						this.tagList.forEach(item => {
							if (this.param.tag_list.includes(item.tag_id)) {
								this.activeTagList.push(item);
							}
						});
					})
				}).catch((err)=>{
						uni.showToast({
							icon:'none',
							title:err.msg
						})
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
					this.tagList =res.list
				}).catch((err)=>{
						uni.showToast({
							icon:'none',
							title:err.msg
						})
					})
			},
			getStreamAdList(EditId){
				let obj = {
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 200000,
					company_id: uni.getStorageSync('userInfo').user_company_id,
					keyword: "",
					status: 1
				}
				streamAdList(obj).then((res)=>{
					console.log('广告res',res);
					this.streamList =res.list
					if(EditId){
						this.EditId = EditId
						this.getAdPlayDetail()
					}
				}).catch((err)=>{
						uni.showToast({
							icon:'none',
							title:err.msg
						})
					})
			},
			radioChange(e){
				this.param.is_default = parseInt(e.detail.value)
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
				// this.$refs.popup.close()
				this.isShowPopup = false;
			},
			handlePopuptagSub(){
				this.isShowPopup = false;
				// this.$refs.popup.close()
				console.log(this.param);
			},
			// ------------------
			toggleStream(type){
				// open 方法传入参数 等同在 uni-popup 组件上绑定 type属性
				// this.$refs.popup1.open(type)
				this.isShowStreamPopup = true;
				console.log(this.$refs.popup1);
			},
			ChangestreamActive(e){
				this.param.play_list = e.detail.value.map(i=>parseInt(i, 10))
				this.activeStreamList = []
				this.streamList.forEach(item => {
					if (this.param.play_list.includes(item.stream_ad_id)) {
						this.activeStreamList.push(item);
					}
				});
			},
			handlePopupStreamCancel(){
				this.param.play_list = []
				this.activeStreamList = []
				// this.$refs.popup1.close()
				this.isShowStreamPopup = false;
			},
			handlePopupStreamSub(){
				// this.$refs.popup1.close()
				this.isShowStreamPopup = false;
				console.log(this.param);
			},
			// ----------
			// 图片上传成功
			afterRead(e){
				console.log(e);
				let imgurl = e.file[0].url
				console.log('img',imgurl);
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
						this.$nextTick(() => {
							uni.hideLoading();
						})
						const data = JSON.parse(res.data);
						this.fileList3 = [
							{
								url:data.data.image_url
							}
						]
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
			// afterRead(item) {
			// 	console.log('呜呜呜呜',item);
			// 	this.fileList3.push({
			// 		url: item
			// 	})
			// },
			deletePic(e){
				console.log('删除',e);
				this.fileList3 = []
			},
			goSave(){
				this.param.company_id = uni.getStorageSync('userInfo').user_company_id;
				if(this.param.name === ''){
					uni.showToast({
						title: '请输入播放列表名称',
						icon: 'none'
					})
					return
				}
				if(this.param.total_time === ''){
					uni.showToast({
						title: '请输入播放时长',
						icon: 'none'
					})
					return
				}
				this.param.total_time = parseInt(this.param.total_time)
				if(this.param.priority === ''){
					uni.showToast({
						title: '请输入优先级',
						icon: 'none'
					})
					return
				}
				this.param.priority = parseInt(this.param.priority)
				if(this.param.play_list.length === 0){
					uni.showToast({
						title: '请选择播放列表',
						icon: 'none'
					})
					return
				}
				if(this.fileList3.length === 0){
					uni.showToast({
						title: '请上传图片封面',
						icon: 'none'
					})
					return
				}
				this.param.image = this.fileList3[0].url;
				if(this.EditId){
					this.param.status = 1
					this.param.play_list_id = this.EditId
					delete this.param.company_id
					AdPlayUpdate(this.param).then((res)=>{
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
					AdPlayCreate(this.param).then((res)=>{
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
		// margin-bottom: 45rpx;
		padding-bottom: 100rpx;
		.item{
			display: flex;
			margin-top: 1px;
			background-color: #fff;
			padding: 20rpx;
			.item_left{
				color: #666;
				font-size: 28rpx;
			}
			.item_right{
				flex: 1;
				text-align: right;
				.uni-input{
					text-align: right;
				}
				.item_right_text{
					font-size: 24rpx;
				}
				.radio{
					font-size: 24rpx;
					padding: 0 10rpx;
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
		// overflow-y: scroll;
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
				font-size: 26rpx;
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
			height: calc(50vh - 80rpx);
			.text{
				font-size: 26rpx;
			}
		}
		.header_text{
			padding-left: 60rpx;
			font-size: 26rpx;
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
			}
			.cell_right{
				display: flex;
				align-items: center;
				flex: 1;
				min-width: 0;
				.right_image{
					width: 100rpx;
					height: 100rpx;
					margin-right: 10rpx;
					image{
						width: 100%;
						height: 100%;
					}
				}
				.right_text{
					font-size: 24rpx;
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