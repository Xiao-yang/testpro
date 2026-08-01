<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="add_content">
		<bc-title title="播放列表" :showBack="true"></bc-title>
		<view class="main_header">
			<div class="main_header_item">
				<view class="main_header_item_left">
					当前播放菜单：
				</view>
				<picker @change="PickerChange" :value="pickerData.PlayTypeIDPicker" :range="pickerData.PlayTypeList">
					<view class="uni-input">{{pickerData.PlayTypeName || '未设置名称'}}</view>
				</picker>
			</div>
			<div class="main_header_item">
				<view class="main_header_item_left">
					展示菜单列表：
				</view>
				<view class="">
					<u-button text="发送" size="mini" @click="getdeviceMenu"></u-button>
				</view>
			</div>
		</view>
		<view style="height: 120rpx;"></view>
		<view class="main">
			<view class="main_item" v-for="(item,index) in playList" :key="item.resource_id">
				<view class="item_header">
					{{item.name}}
				</view>
				<view class="main_main">
					<view class="item_left" >
						<image @click="lookImage(item.image)" v-if="item.image" :src="item.image" alt="" />
						<image v-else src="../../../static/images/status/noimg.png" mode=""></image>
					</view>
					<view class="item_right">
						<view class="right_box">
							<view class="box_text">
								播放时长：
							</view>
							<view class="box_html">
								{{item.play_time}}秒
							</view>
						</view>
						<view class="right_box">
							<view class="box_text">
								播放模式：
							</view>
							<view class="box_html">
								{{item.play_mode == 1?'顺序播放':(item.play_mode == 2?'随机播放':'循环播放')}}
							</view>
						</view>
						<view class="right_box">
							<view class="box_text">
								是否默认：
							</view>
							<view class="box_html">
								{{item.is_default==0?'否':'是'}}
							</view>
						</view>
					</view>
				</view>
				<view class="item_footer">
					
					<view class="footer_item edit" @click="goEdit(item)">
						立即播放
					</view>
					<view class="footer_item share" @click="goShare(item)">
						分享
					</view>
				</view>
			</view>
			<bc-loadmore :status="loadStatus" />
		</view>
		<u-modal :show="isShowModal" width="90vw" showCancelButton @cancel="cancel" @confirm="confirm">
			<view style="display: flex;align-items: center;">
				<view style="font-size: 30rpx;">
					播放时长：
				</view>
				<u--input
				  placeholder="请输入播放时长"
				  border="surround"
				  type="number"
				  v-model="param_updata.play_time"
				></u--input>
			</view>
		</u-modal>
	</view>
</template>

<script>
import { AddevicePlayList ,AddevicePlayCreate, Adbroadcast , AdPlayList,AddevicePlayUpdate,AddeviceReportMenu} from '@/api/advertisingMachine.js'
import { debounce, throttle } from '../../../assets/js/prevent.js'; //存放防抖和节流函数的文件
	export default {
		data(){
			return{
				playList:[], //播放列表
				ListAllData:{},
				params:{
					device_id: "",
					play_list: 0
				},
				loadStatus: 'loading',
				isShowModal:false,
				PlayParam:{
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 20000,
					company_id: uni.getStorageSync('userInfo').user_company_id,
					keyword: "",
					status: 1,
					tag_list: []
				},
				// 下拉框选择
				pickerData:{
					PlayTypeActID: '',
					PlayTypeName: '请选择',
					PlayTypeList: [],
					PlayTypeListAll: [],
					PlayTypeIDPicker: 0,
				},
				// 更新 立即播放
				param_updata:{
					device_id: "",
					adv_id: 0,
					play_time: 0
				}
			}
		},
		onLoad(options) {
			console.log(options);
			if(options.id){
				this.params.device_id = options.id
				this.getList()
			}
		},
		methods:{
			getList(){
				this.loadStatus = 'empty';
				AddevicePlayList(this.params).then((res)=>{
					console.log(res);
					this.getAdPlayList()
					this.ListAllData = res
					this.playList = res.play_list.adv_list
					this.loadStatus = 'nomore';
				}).catch((err)=>{
					uni.showToast({
						icon:'none',
						title:err.msg
					})
				})
			},
			getAdPlayList:debounce(function(){
				AdPlayList(this.PlayParam).then((res)=>{
					console.log(res);
					let list = res.list
					this.pickerData.PlayTypeListAll = list
					for(let i = 0 ; i < list.length; i++){
						this.pickerData.PlayTypeList.push(list[i].name || '未设置名称')
						console.log(list[i].name);
						if(list[i].id === this.ListAllData.play_list_id){
							console.log('t',list[i]);
							this.pickerData.PlayTypeIDPicker = i
							this.pickerData.PlayTypeName = list[i].name
							this.pickerData.PlayTypeActID = list[i].id
						}
					}
					console.log(this.pickerData.PlayTypeList);
				}).catch((err)=>{
					uni.showToast({
						icon:'none',
						title:err.msg
					})
				})
			},400),
			goEdit(item){
				this.isShowModal = true;
				this.param_updata.device_id = this.params.device_id;
				this.param_updata.adv_id = item.stream_ad_id;
				this.param_updata.play_time = item.play_time;
			},
			goShare:debounce(function(item){
				uni.setClipboardData({
				  data:`https://erp.tevv.com.cn/adv/?listId=${this.ListAllData.play_list_id}&reId=${item.resource_id}`,//要被复制的内容
				  success:()=>{//复制成功的回调函数
				    uni.showToast({//提示
				      title:'链接已复制成功',
						icon:'none'
				    })
				  },
				  fail:(err)=>{
						console.log(err);
						uni.showToast({//提示
							title:err.msg,
							icon:'none'
						})
				  }
				});
			},400),
			confirm:debounce(function(){
				if(this.param_updata.play_time === ''){
					uni.showToast({
						icon:'none',
						title:'请输入播放时长'
					})
					return
				}
				Adbroadcast(this.param_updata).then((res)=>{
					uni.showToast({
						icon:'none',
						title:'播放成功'
					})
					this.isShowModal = false;
				}).catch((err)=>{
					uni.showToast({
						icon:'none',
						title:err.msg
					})
				})
			},400),
			
			cancel(){
				this.isShowModal = false;
			},
			PickerChange(e){
				console.log(this.pickerData.PlayTypeListAll);
				let i = e.detail.value;
				this.pickerData.PlayTypeActID = this.pickerData.PlayTypeListAll[i].id;
				this.pickerData.PlayTypeName = this.pickerData.PlayTypeListAll[i].name;
				this.pickerData.PlayTypeIDPicker = i;
				this.getActivePlay()
			},
			getActivePlay(){
				if(!this.ListAllData.id){
					let obj = {
						device_id: this.params.device_id ,
						play_list_id: this.pickerData.PlayTypeActID,
						is_current: 1
					}
					AddevicePlayCreate(obj).then((res)=>{
						uni.showToast({
							icon:'none',
							title:'切换成功！'
						})
					}).catch((err)=>{
						uni.showToast({
							icon:'none',
							title:err.msg
						})
					})
				}else{
					let obj = {
						device_id: this.params.device_id ,
						device_play_list_id: this.ListAllData.id,
						play_list_id: this.pickerData.PlayTypeActID,
						is_current: 1,
						status: 1
					}
					AddevicePlayUpdate(obj).then((res)=>{
						console.log('切换成功',res);
						uni.showToast({
							icon:'none',
							title:'切换成功！'
						})
						this.ListAllData = res;
						this.playList = res.play_list.adv_list;
					}).catch((err)=>{
						uni.showToast({
							icon:'none',
							title:err.msg
						})
					})
				}
				
			},
			getdeviceMenu:debounce(function(){
				console.log('点击菜单列表');
				AddeviceReportMenu({device_id:this.params.device_id}).then((res)=>{
					uni.showToast({
						icon:'none',
						title:'发送成功！'
					})
				}).catch((err)=>{
					uni.showToast({
						icon:'none',
						title:err.msg
					})
				})
			},400),
			lookImage(imgUrl){
				uni.previewImage({
					urls:[imgUrl]
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.add_content{
		min-height: 100vh;
		width: 100%;
		background-color: #f1f1f1;
	}
page{
	background-color: #f1f1f1;
}
	.main_header{
		position: fixed;
		/* #ifdef APP */
			top: 0;
		/* #endif */
		/* #ifndef H5 */
			// top: 88rpx;
		/* #endif */
		width: 100%;
		z-index: 99;
		.main_header_item{
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding: 10rpx 40rpx;
			height: 60rpx;
			background-color: #fff;
			border-top: 1rpx solid #f5f5f5;
			.main_header_item_left{
				flex: 1;
				font-size: 26rpx;
			}
			.uni-input{
				font-size: 26rpx;
			}
		}
		.itemtwo{
			border-top: 1rpx solid #f5f5f5;
		}
	}


.main {
	margin-top: 60rpx;
	padding: 0 20rpx; 
	padding-bottom:100rpx;
  .main_item{
	  background-color: #fff;
	  padding: 20rpx;
	  border-radius: 15rpx;
	  margin-top: 20rpx;
	  color: #666;
	  .item_header{
		  font-size: 26rpx;
		  margin-bottom: 10rpx;
	  }
	  .main_main{
		  display: flex;
		 .item_left{
		 	width: 140rpx;
		 	height: 140rpx;
			border-radius: 10rpx;
		 	image{
		 		width: 100%;
		 		height: 100%;
				border-radius: 10rpx;
		 	}
		 }
		 .item_right{
		 	padding-left: 20rpx;
		 	flex: 1;
		 	min-width: 0;
		 	.right_box{
		 		display: flex;
				font-size: 24rpx;
				color: #666;
		 		.box_text{
		 			white-space: nowrap;
		 		}
		 	}
		 } 
	  }
		.item_footer{
			display: flex;
			justify-content: flex-end;
			.footer_item{
				text-align: center;
				font-size: 24rpx;
			}
			.edit{
				color: #6cd12d;
				margin-right: 20rpx;
			}
			.share{
				color: #6cd12d;
			}
		}
  }

}

</style>