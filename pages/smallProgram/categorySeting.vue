<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="商品分类列表" rightBtn="添加分类" @rightClick="handleGo" :showBack="true"></bc-title>
		<view class="content">
			<view class="item">
				<view class="all_goods" @click="handleAllGoods">
					<view class="all_goods_title">全部商品</view>
					<view class="all_goods_content">
						共计:<text>{{allCount}}</text>件商品
					</view>
					<view class="all_goods_btn">
						去管理
					</view>
				</view>
			</view>
			<HM-dragSorts ref="dragSorts" :list="categoryList" :status="loadStatus" :autoScroll="true" :feedbackGenerator="true" :listHeight="300" :rowHeight="66" @confirm="confirm" @onclick="handleRelevance" @handleClick="handleClick"></HM-dragSorts> 
		</view>
	</view>
</template>

<script defer>
	import {
		miniShopCategoryList,
		miniShopAllGoodsList,
		miniShopCategoryUpdate
	} from '@/api/smallProgram.js'
	import dragSorts from '@/uni_modules/HM-dragSorts/components/HM-dragSorts/HM-dragSorts.vue'
	export default {
		components: {'HM-dragSorts':dragSorts},
		data() {
			return {
				loadStatus: 'loading',
				// 导航栏高度
				navBarHeight: 90,
				params: {
					page: 1,
					size: 200,
					desc: "",
					order_by: "priority"
				},
				categoryList:[],
				allCount: 0,
				dragList: []
			};
		},
		onLoad() {
			this.getMiniShopCategoryList()
			this.getMiniShopAllGoodsList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getMiniShopCategoryList()
			}, 100);
		},
		// 下拉刷新
		onPullDownRefresh() {
			this.params.page = 1
			setTimeout(() => {
				this.getMiniShopCategoryList()
			}, 100);
			uni.stopPullDownRefresh(); //停止刷新
		},
		methods: {
            confirm(e){
				this.dragList = e.list
				this.dragList.forEach((item, index) =>{
					miniShopCategoryUpdate({
						name: item.name,
						image: item.image ? item.image : '',
						desc: item.desc ? item.desc : '',
						priority: index + 1,
						note: item.note ? item.note : '',
						category_id: item.id
					}).then(res => {
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				})
            },
			sendValue(DATA){
				this.categoryList = []
				this.params.page = 1
				this.getMiniShopCategoryList()
			},
			goBack() {
				uni.navigateBack()
			},
			handleGo() {
				uni.navigateTo({
					url: "/pages/smallProgram/addCategory"
				})
			},
			handleClick(id){
				uni.navigateTo({
					url: "/pages/smallProgram/addCategory?id=" + id
				})
			},
			handleRelevance(title,id){
				uni.navigateTo({
					url: `/pages/smallProgram/relevanceGoods?title=${title}&id=` + id
				})
			},
			handleAllGoods(){
				uni.navigateTo({
					url: "/pages/smallProgram/allRelevanceGoods"
				})
			},
			getMiniShopCategoryList() {
				miniShopCategoryList(this.params).then(res => {
					if (this.params.page == 1) {
						this.categoryList = res.list
					} else {
						this.categoryList = [...this.categoryList, ...res.list]
					}
					if (this.categoryList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.categoryList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
					this.categoryList.forEach(item => {
						item.disabled = false
						item.color = this.handleColor()
					})
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			getMiniShopAllGoodsList(){
				miniShopAllGoodsList({
                    keyword: "",
                    show_in_shop: 0,
                    desc: "",
                    order_by: "",
                    page: 1,
                    size: 1
                }).then(res => {
					this.allCount = res.count
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleColor(){
				var r = Math.floor(Math.random() * 256); // 0-255之间的随机数
				var g = Math.floor(Math.random() * 256);
				var b = Math.floor(Math.random() * 256);
				return "rgb(" + r + ", " + g + ", " + b + ")";
			},
			load() {
				this.getMiniShopCategoryList()
			}
		}
	}
</script>

<style>
	page{
		background-color: #fdfdfd;
	}
</style>
<style lang="scss" scoped>
	.box {
		.content {
			width: 100%;
			padding: 20rpx;
			.item {
				width: 100%;
				color: #333;
                
				.all_goods {
					margin-top: 20rpx;
					width: 100%;
					height: 260rpx;
					// padding: 40rpx 0rpx 20rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					flex-direction: column;
					// background-image: linear-gradient(25deg, #b76174, #d295a0, #eac9ce, #ffffff);
					background-image: linear-gradient(25deg, #228736, #5aae4f, #8ad66a, #bbff86);
					border-radius: 40rpx;
					color: #fff;
					box-shadow:
					  0px 9.9px 3.9px rgba(0, 0, 0, 0.094),
					  0px 8px 10px rgba(0, 0, 0, 0.17)
					;
					.all_goods_title{
						font-size: 25rpx;
					}
					.all_goods_content{
						padding: 20rpx 0rpx 30rpx;
						font-size: 26rpx;
						text{
							margin: 0rpx 15rpx;
							font-size: 36rpx;
							font-weight: bold;
						}
					}
					.all_goods_btn{
						padding: 5rpx 30rpx;
						font-size: 22rpx;
						color: #fff;
						background-color: rgba(255, 255, 255, .5);
						border-radius: 40rpx;
					}
				}
				.other_goods{
					margin-top: 20rpx;
					padding: 20rpx;
					display: flex;
					justify-content: space-between;
					align-items: center;
					width: 100%;
					border-radius: 40rpx;
					background-color: #fff;
					box-shadow:
					  0px 9.9px 3.9px rgba(0, 0, 0, 0.094),
					  0px 17px 10px rgba(0, 0, 0, 0.17)
					;
					.img {
						image {
							width: 100rpx;
							height: 100rpx;
							border-radius: 30rpx;
						}
						view{
							width: 100rpx;
							height: 100rpx;
							border-radius: 30rpx;
							text-align: center;
							line-height: 100rpx;
							color: #fff;
							font-size: 12px;
						}
					}
					
					.info {
						margin-left: 20rpx;
						flex: 1;
					
						.name {
							margin-bottom: 10rpx;
							font-size: 26rpx;
						}
					
						.phone {
							font-size: 20rpx;
						}
					}
					
					.icon {
						width: 120rpx;
						font-size: 15px;
						display: flex;
						align-items: center;
						justify-content: flex-end;
					}
				}
			}
		}
	}
</style>