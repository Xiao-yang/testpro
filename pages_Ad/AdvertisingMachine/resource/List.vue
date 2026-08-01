<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="add_content">
		<bc-title title="资源列表" :showBack="true"></bc-title>
		<view class="main">
			<view class="main_item" v-for="(item,index) in ResourceList" :key="item.resource_id">
				<view class="main_main">
					<view class="item_right">
						<view class="right_box">
							<view class="box_text">
								资源名称：
							</view>
							<view class="box_html">
								{{item.resource_name}}
							</view>
						</view>
						<view class="right_box">
							<view class="box_text">
								类型：
							</view>
							<view class="box_html">
								{{item.resource_type_info}}
							</view>
						</view>
						<view class="right_box">
							<view class="box_text">
								资源URL：
							</view>
							<view class="box_html">
								{{item.resource_url}}
							</view>
						</view>
						<view class="right_box">
							<view class="box_text">
								标签：
							</view>
							<view class="box_html">
								<block v-for="(i,tagIndex) in item.tag_list" :key="i.tag_id">
									<text >{{i.tag_name}}</text>
									<text v-if="tagIndex !== item.tag_list.length - 1">、</text>
								</block>
							</view>
						</view>
						<view class="right_box">
							<view class="box_text">
								创建时间：
							</view>
							<view class="box_html">
								{{item.c_time}}
							</view>
						</view>
					</view>
				</view>
				<view class="item_footer">
					<view class="footer_item edit" @click="goEdit(item)">
						编辑
					</view>
					<view class="footer_item delete" @click="goDelete(item)">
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
	import { AdResourceList,AdResourceUpdate } from '@/api/advertisingMachine.js'
	export default {
		data(){
			return{
				ResourceList:[], //播放列表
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
				AdResourceList(this.params).then((res)=>{
					console.log(res.list);
					if (this.params.page == 1) {
						this.ResourceList = res.list
					} else {
						this.ResourceList = [...this.ResourceList, ...res.list]
					}
					if (this.ResourceList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.ResourceList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				})
			},
			goEdit(item){
				uni.navigateTo({
					url:'./AddResource?item='+JSON.stringify(item)
				})
			},
			goCreate(){
				uni.navigateTo({
					url:'./AddResource'
				})
			},
			goDelete(data){
				uni.showModal({
					title:'温馨提示',
					content:'确定要删除此资源吗？',
					success:((res)=>{
						if(res.confirm){
							data.status = -1
							AdResourceUpdate(data).then((res)=>{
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
		  // font-weight: 700;
		  margin-bottom: 10rpx;
	  }
	  .main_main{
		  display: flex;
		 .item_right{
		 	flex: 1;
		 	min-width: 0;
		 	.right_box{
		 		display: flex;
				align-items: center;
				font-size: 25rpx;
		 		.box_text{
		 			white-space: nowrap;
					width: 150rpx;
		 		}
				.box_html{
					word-break:break-all;
					flex: 1;
					min-width: 0;
				}
		 	}
		 } 
	  }
		.item_footer{
			display: flex;
			justify-content: flex-end;
			padding-top: 20rpx;
			.footer_item{
				width: 100rpx;
				text-align: center;
				font-size: 26rpx;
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