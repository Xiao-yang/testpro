<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="add_content">
		<bc-title title="广告流列表" :showBack="true"></bc-title>
		<view class="main">
			<view class="main_item" v-for="(item,index) in playList" :key="item.id">
				<view class="item_header">
					{{item.name}}
				</view>
				<view class="main_main">
					<view class="item_left">
						<image v-if="item.image" :src="item.image" alt="" />
						<image v-else src="../../../static/images/status/noimg.png" mode=""></image>
					</view>
					<view class="item_right">
						<view class="right_box">
							<view class="box_text">
								播放时长：
							</view>
							<view class="box_html">
								{{item.total_time}}秒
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
					<view class="footer_item edit" @click="goEdit(item.id)">
						编辑
					</view>
					<view class="footer_item delete" @click="goDelete(item.id)">
						删除
					</view>
				</view>
			</view>
			<bc-loadmore :status="loadStatus" />
		</view>

		<!-- 新增按钮 -->
		<view class="btn">
			<view class="" @click="goCreate">
				新增
			</view>
		</view>
	</view>
</template>

<script>
	import { AdPlayList ,AdPlayUpdate,AdPlayDetail} from '@/api/advertisingMachine.js'
	export default {
		data(){
			return{
				playList:[], //播放列表
				params:{
					desc: "yes",
					order_by: "id",
					page: 1,
					size: 10,
					company_id: uni.getStorageSync('userInfo').user_company_id,
					keyword: "",
					status: 1,
					tag_list: [],
				},
				loadStatus: 'loading'
			}
		},
		onLoad(options) {
			 this.getList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getList()
			}, 100);
		},
		methods:{
			getList(){
				AdPlayList(this.params).then((res)=>{
					console.log(res.list);
					if (this.params.page == 1) {
						this.playList = res.list
					} else {
						this.playList = [...this.playList, ...res.list]
					}
					if (this.playList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.playList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				})
			},
			goEdit(id){
				uni.navigateTo({
					url:'./AddStream?EditId='+id
				})
			},
			goCreate(){
				uni.navigateTo({
					url:'./AddStream'
				})
			},
			goDelete(id){
				uni.showModal({
					title:'温馨提示',
					content:'确定要删除此播放列表吗？',
					success:((res)=>{
						if(res.confirm){
							AdPlayDetail({play_list_id:id}).then((data)=>{
								data.play_list_id = data.id
								data.status = -1
								data.play_list = data.adv_list.map((i)=>i.stream_ad_id)
								data.tag_list = data.tag_list.map((i)=>i.tag_id)
								AdPlayUpdate(data).then((res)=>{
									this.params.page == 1
									this.getList()
									uni.showToast({
										title: '删除成功',
										icon: 'none'
									})
								}).catch((err)=>{
									uni.showToast({
										title: err.msg,
										icon: 'none'
									})
								})
							})
						}
					})
				})
				
			}
		}
	}
</script>

<style lang="scss" scoped>
.add_content{
	min-height: 100vh;
	background-color: #f8f8f8;
	width: 100%;
}

.main {
	padding: 20rpx; 
	padding-bottom:100rpx;
  .main_item{
	  background-color: #fff;
	  padding: 20rpx;
	  border-radius: 15rpx;
	  margin-bottom: 20rpx;
	  color: #666;
	  .item_header{
		  font-size: 28rpx;
		  margin-bottom: 10rpx;
	  }
	  .main_main{
		  display: flex;
		 .item_left{
		 	width: 120rpx;
		 	height: 120rpx;
		 	image{
		 		width: 100%;
		 		height: 100%;
		 	}
		 }
		 .item_right{
		 	padding-left: 20rpx;
		 	flex: 1;
		 	min-width: 0;
		 	.right_box{
		 		display: flex;
				font-size: 24rpx;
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
				width: 100rpx;
				text-align: center;
				font-size: 25rpx;
			}
			.edit{
				color: #6cd12d;
			}
			.delete{
				color: #f56c6c;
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