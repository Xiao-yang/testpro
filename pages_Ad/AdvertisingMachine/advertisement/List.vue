<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="add_content">
		<bc-title title="广告列表" :showBack="true"></bc-title>
		<view class="main">
			<view class="main_item" v-for="(item,index) in StreamList" :key="item.stream_ad_id">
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
								{{item.play_time}}秒
							</view>
						</view>
						<view class="right_box">
							<view class="box_text">
								资源名称：
							</view>
							<view class="box_html">
								{{item.resource_info.resource_name}}
							</view>
						</view>
						<view class="right_box">
							<view class="box_text">
								标签名称：
							</view>
							<view class="box_html">
							<text v-for="(i,tagIndex) in item.tag_list" :key="i.tag_id">
								{{i.tag_name}}
								<text v-if="tagIndex !== 0 || tagIndex != item.tag_list.length - 1">、</text>
							</text>
							</view>
						</view>
					</view>
				</view>
				
			</view>
			<bc-loadmore :status="loadStatus" />
		</view>
	</view>
</template>

<script>
	import { streamAdList } from '@/api/advertisingMachine.js'
	export default {
		data(){
			return{
				StreamList:[],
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
				streamAdList(this.params).then((res)=>{
					console.log(res.list);
					if (this.params.page == 1) {
						this.StreamList = res.list
					} else {
						this.StreamList = [...this.StreamList, ...res.list]
					}
					if (this.StreamList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.StreamList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.add_content{
		width: 100%;
		min-height: 100vh;
		background-color: #f1f1f1;
	}
	page{
		background-color: #f1f1f1;
	}
.main {
	padding: 20rpx; 
	// margin-top: 20rpx;
  .main_item{
	  background-color: #fff;
	  padding: 20rpx;
	  border-radius: 15rpx;
	  margin-bottom: 20rpx;
	  color: #666;
	  .item_header{
		  font-size: 30rpx;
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
  }
}
</style>