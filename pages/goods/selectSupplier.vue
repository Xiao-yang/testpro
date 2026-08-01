<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="供应商列表" rightBtn="添加供应商" @rightClick="handleGo" :showBack="true"></bc-title>
		<view class="content" v-if="supplierList.length > 0">
			<checkbox-group @change="handleChecked">
			    <u-index-list :index-list="indexList">
			    	<template v-for="(item, index) in itemArr">
			    		<u-index-item class="list">
			    			<u-index-anchor :text="indexList[index]" height="45rpx" bgColor="#f1f1f1"></u-index-anchor>
			    			<view class="item" v-for="it in item" :key="it.supplier_id">
			    				<view class="img">
			    					<image v-if="it.image[0]" :src="it.image[0]" style="width: 120rpx;height: 120rpx;" :lazy-load="true" mode="aspectFill"></image>
			    					<image v-else src="/static/images/status/noimg.png" style="width: 120rpx;height: 120rpx;" :lazy-load="true" mode="aspectFill"></image>
			    				</view>
			    				<view class="info">
			    					<view class="name">
			    						{{it.name}}
			    					</view>
			    					<view class="phone">
			    						{{it.phone}}
			    					</view>
			    					<view class="time">
			    						{{it.c_time}}
			    					</view>
			    				</view>
			    				<view class="check">
									<checkbox :checked="it.checked" :value="it.supplier_id"></checkbox>
			    				</view>
			    			</view>
			    		</u-index-item>
			    	</template>
			    </u-index-list>
			</checkbox-group>
		</view>
		<view class="content" v-else>
			<bc-loadmore style="background-color: #fff;" :status="loadStatus"></bc-loadmore>
		</view>
		<view class="btn">
			<view class="" @click="handleCommit">
				确认
			</view>
		</view>
	</view>
</template>

<script defer>
	import { pinyin } from "pinyin-pro";
	import {
		getSupplier,
		searchSupplier
	} from '@/api/user.js'
	export default {
		data() {
			return {
				loadStatus: 'loading',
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
				supplierList:[],
				timer: null,
				selectGoodsList: [],
				selectSupplierList: [],
				indexList: [],
				itemArr: []
			};
		},
		onLoad(options) {
			this.selectSupplierList = JSON.parse(decodeURIComponent(options.selectSupplier.replace(/%/g, '%25')))
			this.getSupplierList()
		},
		methods: {
			handleCommit(){
				const filteredResult = this.itemArr.flatMap(subArray => 
				    subArray.filter(item => this.selectGoodsList.includes(item.supplier_id))
				);
				var pages = getCurrentPages();
				var prevPage = pages[pages.length - 2]; //上一个页面
				prevPage.$vm.sendSelectSupplier(filteredResult); // sendValue是A页面自定义的方法
				uni.navigateBack()
			},
			handleChecked(e){
				this.selectGoodsList = e.detail.value
			},
			sendValue(){
				this.params.page = 1
				this.supplierList = []
				this.getSupplierList()
			},
			goBack() {
				uni.navigateBack({
					data: 1
				})
			},
			handleGo() {
				this.pageSkipCheck(4, false, "/pages/personnel/addSupplier")
			},
			getSupplierList() {
				this.loadStatus = 'loading'
				searchSupplier(this.params).then(res => {
					this.supplierList = res.list
					if (this.supplierList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.supplierList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
					let arr = this.transformData(this.supplierList)
					this.indexList = arr.map(item => item.lat)
					this.itemArr = arr.map(item => item.data)
					
					if(this.selectSupplierList.length <= 0) return
					this.selectGoodsList = this.selectSupplierList.map(item => item.supplier_id.toString());
					// 遍历并添加 checked 属性
					this.itemArr = this.itemArr.map(subArray => 
					    subArray.map(item => {
					        if (this.selectGoodsList.includes(item.supplier_id)) {
					            return { ...item, checked: true };
					        }
					        return item;
					    })
					);
				})
			},
			// 处理供应商数据
			transformData(data){
				const result = {};
				// 定义特殊字符、表情和数字的正则表达式
				const specialCharRegex = /[^a-zA-Z0-9一-龥]/;  // 判断特殊字符或表情
				const numberRegex = /^[0-9]/;  // 判断是否以数字开头
				data.forEach(item => {
				    if (!item.name) return;
					this.$set(item, 'checked', false)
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

		.content {
			padding-bottom: 150rpx;
			box-sizing: border-box;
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
						width: 120rpx;
						height: 120rpx;
						border-radius: 5rpx;
					}
				}

				.info {
					margin-left: 20rpx;
					flex: 1;

					.name {
						font-size: 26rpx;
					}

					.phone {
						font-size: 24rpx;
					}
					.time{
						font-size: 24rpx;
					}
				}

				.check {
					padding-right: 30rpx;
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
			z-index: 99;
			
			view {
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
	}
</style>