<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title :title="isWaste ? '包装交回者' : '客户列表'" :rightBtn="isWaste ? '添加交回者' : '添加客户'" @rightClick="handleGo" :showBack="true"></bc-title>
		<view class="select" :style="{ 'top':( statusBarHeight + 44) + 'px' }">
			<u-search shape="square" v-model="params.keyword" @change="handleChange" @custom="handleSearch" @search="handleSearch" :showAction="true" actionText="搜索" :animation="true"></u-search>
		</view>
		<view class="content" :style="{ 'paddingTop': `calc(90rpx)`}" v-if="customerList.length > 0">
			<u-index-list :index-list="indexList">
				<template v-for="(item, index) in itemArr">
					<u-index-item class="list">
						<u-index-anchor :text="indexList[index]" height="45rpx" bgColor="#f1f1f1"></u-index-anchor>
						<view class="item" v-for="it in item" :key="it.customer_id" @click="handleClick(it)">
							<view class="img">
								<image v-if="it.image[0]" :src="it.image[0]" mode="aspectFill"></image>
								<image v-else src="/static/images/status/noimg.png" mode="aspectFill"></image>
							</view>
							<view class="info">
								<view class="name">
									客户名称：{{it.name}}
								</view>
								<view class="name">
									客户电话：{{it.phone}}
								</view>
								<view class="name">
									客户证件：{{it.id_card_no}}
								</view>
								<view class="name">
									创建时间：{{it.c_time}}
								</view>
							</view>
						</view>
					</u-index-item>
				</template>
			</u-index-list>
		</view>
		<view class="content" :style="{ 'paddingTop': `calc(90rpx)`}" v-else>
			<bc-loadmore style="background-color: #f8f8f8;" :status="loadStatus"></bc-loadmore>
		</view>
	</view>
</template>

<script defer>
	import { pinyin } from "pinyin-pro";
	import {
		getCustomer,
		searchCustomer
	} from '@/api/user.js'
	export default {
		data() {
			return {
				loadStatus: 'loading',
				statusBarHeight: 0,
				// 导航栏高度
				navBarHeight: 90,
				params: {
					company_id: uni.getStorageSync('userInfo').user_company_id,
					desc: "123",
					order_by: "",
					page: 1,
					size: 10000,
					keyword: ""
				},
				customerList:[],
				timer: null,
				isWaste: false,
				indexList: [],
				itemArr: []
			};
		},
		onLoad(options) {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			if(options.type){
				this.isWaste = true
			}
			this.getCustomerList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getCustomerList()
			}, 100);
		},
		// 下拉刷新
		onPullDownRefresh() {
			this.params.page = 1
			setTimeout(() => {
				this.getCustomerList()
			}, 100);
			uni.stopPullDownRefresh(); //停止刷新
		},
		methods: {
			sendValue(){
				this.params.page = 1
				this.customerList = []
				this.getCustomerList()
			},
			handleChange(e){
				clearTimeout(this.timer)
				this.timer = setTimeout(() =>{
					this.params.page = 1
					this.getCustomerList()
				},300)
			},
			handleSearch(){
				this.getCustomerList()
			},
			goBack() {
				uni.navigateBack({
					data: 1
				})
			},
			handleGo() {
				this.pageSkipCheck(3, false, "/pages/personnel/addCustomer")
			},
			handleClick(item){
				// 是否为固废选择客户
				if(this.isWaste){
					var pages = getCurrentPages();
					var prevPage = pages[pages.length - 2]; //上一个页面
					prevPage.$vm.sendCustomerValue(item); // sendValue是A页面自定义的方法
					uni.navigateBack()
				}else{
					var pages = getCurrentPages();
					var prevPage = pages[pages.length - 2]; //上一个页面
					prevPage.$vm.sendCustomerValue(item); // sendValue是A页面自定义的方法
					// uni.setStorageSync('customerInfo', {customer_id: item.customer_id, customer_name: item.name, credit: item.credit})
					uni.navigateBack()
				}
			},
			getCustomerList() {
				this.loadStatus = 'loading'
				searchCustomer(this.params).then(res => {
					this.customerList = res.list
					if (this.customerList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.customerList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
					
					if(this.customerList.length > 0){
						let arr = this.transformData(this.customerList)
						this.indexList = arr.map(item => item.lat)
						this.itemArr = arr.map(item => item.data)
					}
				})
			},
			// 处理客户数据
			transformData(data){
				const result = {};
				// 定义特殊字符、表情和数字的正则表达式
				const specialCharRegex = /[^a-zA-Z0-9\u4e00-\u9fa5]/;  // 判断特殊字符或表情
				const numberRegex = /^[0-9]/;  // 判断是否以数字开头
				data.forEach(item => {
				    if (!item.name) return;
				    // 获取 name 字段的首字母
				    const firstChar = item.name[0];
				    let firstLetter = '';
				    // 如果首字符是特殊字符、表情或数字，归类到 '#'
				    if (specialCharRegex.test(firstChar) || numberRegex.test(firstChar)) {
				        firstLetter = '#';
				    } else {
				        // 获取拼音首字母并转换为大写
				        firstLetter = pinyin(firstChar, { pattern: "first", toneType: "none" }).toUpperCase();
				    }
				    // 如果该首字母分类不存在，初始化一个空数组
				    if (!result[firstLetter]) {
				        result[firstLetter] = [];
				    }
				    // 添加数据到对应的分类
				    result[firstLetter].push(item);
				});
			
				// 转换成符合格式的结果，并按照拼音首字母进行排序
				const finalResult = Object.keys(result)
				    .sort() // 按字母顺序排序
				    .map(key => ({
				        lat: key,
				        data: result[key]
				    }));
				return finalResult;
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		height: 100vh;
		background-color: #f8f8f8;
		.select{
			padding: 0rpx 20rpx;
			box-sizing: border-box;
			display: flex;
			align-items: center;
			justify-content: center;
			position: fixed;
			left: 0;
			top: 0;
			width: 100%;
			height: 90rpx;
			box-sizing: border-box;
			background-color: #fff;
			z-index: 99;
		}

		.content {
			width: 100%;
			background-color: #fff;
			.item {
				padding: 20rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				width: 100%;
				box-sizing: border-box;
				color: #333;
				border-bottom: 1rpx solid #f8f8f8;

				.img {
					image {
						width: 110rpx;
						height: 110rpx;
						border-radius: 15rpx;
					}
				}

				.info {
					margin-left: 20rpx;
					flex: 1;

					.name {
						margin-bottom: 2rpx;
						font-size: 25rpx;
					}
				}

				.icon {
					width: 100rpx;
					text-align: right;
					font-size: 26rpx;
				}
			}
		}
	}
</style>