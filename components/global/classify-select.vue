<template>
	<view class="box">
		<view class="status-bar">
			
		</view>
		<view class="header bc-rela bc-border-b">
			<view class="h-left bc-align-center bc-row-center" @click="goBack">
					<u-icon :size="18" name="arrow-left" color="#202122"></u-icon>
			</view>
			<view class="search-box" @click="search" v-if='isSearch'>
				<u-icon name="search" color="#888888" size="28rpx"></u-icon>
				<text style="font-size: 26rpx;">请输入商品或分类名称</text>
			</view>
			<view class="header-title" style="font-size: 26rpx;" v-else>
				选择分类
			</view>
			<view v-if="isReset && !isEmpty" class="bc-abso reset-btn" @click="reset">
				重置
			</view>
		</view>
		<bc-loadmore :loadText="{empty:'暂无分类'}" status="empty" @load="load" v-if="isEmpty"></bc-loadmore>
		<view class="cat-box" v-else>
			<view class="left">
				<view @click="setLeftIndex(index)" class="l-item" :class="{active:index == leftIndex}"
					v-for="(item,index) in classLsit" :key="index">
					<text style="font-size: 28rpx;"> {{item.label}} </text>
				</view>
			</view>
			<view class="right" v-if='leftIndex == 0 && isCommon && commonList.length'>
				<view class="r-item">
					<view class="title bc-p-t-24 bc-p-row-24 bc-p-b-24 bc-row-between bc-align-center">
						<text style="font-size: 26rpx;">常用分类</text>
						<!-- <u-icon v-if='_item.isShow' :size="28" name="arrow-up" color="#202122"></u-icon>
						<u-icon v-if='!_item.isShow' :size="28" name="arrow-down" color="#202122"></u-icon> -->
					</view>
					<view class="wrap refWrap bc-p-l-24">
						<view @click="setCommonClass(item)" :style="{marginRight:index%3 == 2 ? '0px' : '18rpx'}" class="w-item"
						  v-for="(item,index) in commonList" :key="index" style="font-size: 25rpx;">
							{{item.name}}
						</view>
					</view>
				</view>
			</view>
			<template v-else>
				<view class="right" style="font-size: 25rpx;" v-if='classLsit[leftIndex] && classLsit[leftIndex].children'>
					<view class="r-item"  v-for="(_item,_index) in classLsit[leftIndex].children" :key="_index">
						<view class="title bc-p-t-24 bc-p-row-24 bc-p-b-24 bc-row-between bc-align-center" @click="_item.isShow = !_item.isShow">
							<text>{{_item.label}}</text>
							<u-icon v-if='_item.isShow' :size="14" name="arrow-up" color="#202122"></u-icon>
							<u-icon v-if='!_item.isShow' :size="14" name="arrow-down" color="#202122"></u-icon>
						</view>
						<view  class="wrap refWrap bc-p-l-24"  :style="{height:_item.isShow ? 'auto' : '0px'}">
							<view :style="{marginRight: __index%3 == 2 ? '0px' : '18rpx'}" class="w-item"
								@click="setClassifyId(_item,__item)" v-for="(__item,__index) in _item.children" :key="__index">
								{{__item.label}}
							</view>
						</view>
					</view>
				</view>
			</template>
		</view>
		
	</view>
</template>

<script>
	import {
		getClassifyList,
		commonClassify
	} from '@/api/product.js'
	import { getProductClassify } from '@/api/select'
	import { mapGetters } from 'vuex';
	export default {
		computed: {
		  ...mapGetters('user', {
				userInfo: 'info'
			}),
		},
		props:{
			isSearch:{
				type:Boolean,
				default:false
			},
			isCommon:{
				type:Boolean,
				default:false
			},
			query:{
				type:Object,
				default: {
					org_id: '',
					status: '',
					application: ''
				}
			}
		},
		data() {
			return {
				classLsit: [],
				isEmpty:false,
				commonList:[],
				leftIndex: 0,
				isReset: false
			}
		},
		mounted(){
			this.$nextTick(() =>{
				this.get_class()
				this.initData()
			},300)
		},
		methods: {
			goBack(){
				uni.navigateBack()
			},
			initData() {
				const {  isReset } = this.query
				if (isReset) {
					this.isReset = isReset
				}
			},
			getCommonClassify(newRes){
				commonClassify({
				  org_id: uni.getStorageSync('userInfo').org_id
				}).then(res => {
				  this.commonList = res
					if(res.length){
						let common =[
							{
								id: "",
								label: "常用分类",
								sort: 999,
								children:[]
							}
						] 
						this.classLsit = [...common , ...newRes]
					}else{
						this.classLsit = newRes
					}
					if(!this.classLsit.length){
						this.isEmpty = true
					}else{
						this.isEmpty = false
					}
				}).catch(err => {
				  console.log(err);
				})
			},
			get_class() {
				console.log(this.query, '到底是为什么');
				if(this.query.org_id){
					getProductClassify({
						org_id: this.query.org_id,  // 机构id,
						status:this.query.status || '',
						application: this.query.application || '',  // 1:私域商品 2:公域商品
						name: ""  // 分类名称
					}).then(res => {
						let newRes = res.a_list.map(item => {
							item.children = item.children.map(item2 => {
								item2.isShow = true
								return item2
							})
							return item
						})
						
						if(this.isCommon){
							this.getCommonClassify(newRes)
						}else{
							this.classLsit = newRes
						}
						if(!this.classLsit.length){
							this.isEmpty = true
						}else{
							this.isEmpty = false
						}
					})
				}else{
					getClassifyList({}).then((res) => {
						let newRes = res.map(item => {
							item.children = item.children.map(item2 => {
								item2.isShow = true
								return item2
							})
							return item
						})
						
						if(this.isCommon){
							this.getCommonClassify(newRes)
						}else{
							this.classLsit = newRes
						}
					})
				}
				
			},
			setLeftIndex(index) {
				this.leftIndex = index
				// if(index != 0){
				// 	this.$nextTick(() => {
				// 		this.$refs.refWrap.init()
				// 	})
				// }
			},
			search(){
				this.$router.push({
					path:'/pages/product/productInfo/searchClass'
				})
			},
			setClassifyId(item1,item2) {
				let obj = {
					c1_code: this.classLsit[this.leftIndex].id,
					c1_name: this.classLsit[this.leftIndex].label,
					c2_code: item1.id,
					c2_name: item1.label,
					c3_code: item2.id,
					c3_name: item2.label
				}
				this.$emit('classifyChange',obj)	
			},
			setCommonClass(item){
				let obj = {
					c1_code: item.c1_code,
					c1_name: item.c1_name,
					c2_code: item.c2_code,
					c2_name: item.c2_name,
					c3_code: item.code,
					c3_name: item.name
				}
				this.$emit('classifyChange',obj)
			},
			reset() {
				this.$emit('reset')
			}
		}
	}
</script>

<style lang="scss">
	.classify-select{
		width: 100%;
		height: 100%;
	}
	.header{
		display: flex;
		align-items: center;
		height: 100rpx;
		background: #fff;
		.h-left{
			width: 80rpx;
			height: 100rpx;
		}
		.reset-btn{
			color: $theme-color;
			right: 45rpx; 
			top: 50%; 
			transform: translateY(-50%);
		}
	}
	.search-box{
		flex: 1;
		height: 70rpx;
		background: #ffffff;
		border: 1px solid #dddddd;
		border-radius: 5px;
		box-shadow: 0px 1px 6px 0px rgba(0,0,0,0.05); 
		margin-right: 30rpx;
		display: flex;
		align-items: center;
		padding: 0rpx 20rpx;
		text{
			color: #c4c4c6;
			font-size: 30rpx;
			margin-left: 10rpx;
		}
	}
	.header-title{
		flex: 1;
		height: 100rpx;
		line-height: 100rpx;
		text-align: center;
		margin-right: 80rpx;
		font-weight: 500;
		
	}
	.status-bar{
		width: 100%;background: #fff;
		height: var(--status-bar-height);
	}
  .cat-box {
  	position: absolute;
  	top:calc(var(--status-bar-height) + 100rpx );
  	bottom: 0px;
  	left: 0px;
  	right: 0px;
  	background: #f3f4f6;
  	display: flex;
    
  	.left {
  		width: 160rpx;
  		height: 100%;
  		overflow-y: scroll;
  		background: #fff;
    
  		.l-item {
  			position: relative;
  			height: 128rpx;
  			padding: 0rpx 20rpx;
  			display: flex;
  			align-items: center;
  			justify-content: center;
    
  			text {
  				font-size: 28rpx;
  				color: #202122;
  				color: #202122;
  				width: 100%;
  				display: -webkit-box;
  				-webkit-box-orient: vertical;
  				-webkit-line-clamp: 2;
  				overflow: hidden;
  				line-height: 40rpx;
  				text-align: center;
  			}
  		}
    
  		.active {
  			background: #f3f4f6;
  		}
    
  		.active::before {
  			position: absolute;
  			left: 0px;
  			content: '';
  			width: 6rpx;
  			height: 52rpx;
  			top: 50%;
  			margin-top: -26rpx;
  			background: #00a0ac;
  			border-radius: 0px 5px 5px 0px;
  		}
  	}
    
  	.right {
  		flex: 1;
  		height: 100%;
  		overflow-y: scroll;
  		padding: 16rpx;
    
  		.r-item {
  			border-radius: 5px;
  			background: #fff;
  			overflow: hidden;
  			margin-bottom: 20rpx;
    
  			.r-i-title {
  				height: 90rpx;
  				display: flex;
  				align-items: center;
  				justify-content: space-between;
  				color: #202122;
  				font-size: 30rpx;
  				padding: 0rpx 24rpx;
  			}
  		}
    
  		.wrap {
				width: 100%;
  			display: flex;
  			flex-wrap: wrap;
  			padding-right: 24rpx;
				
  			height: auto;
  			transition: 0.3s;
    
  			.w-item {
  				width: calc(33.333% - 12rpx);
  				overflow: hidden;
  				text-overflow: ellipsis;
  				white-space: nowrap;
  				height: 52rpx;
  				line-height: 52rpx;
  				text-align: center;
  				background: #fff;
					border: 1px solid #c4c4c4;
					border-radius: 2px;
  				color: #333;
  				margin-bottom: 24rpx;
					padding: 0rpx 10rpx;
  			}
  		}
  	}
  }
</style>
