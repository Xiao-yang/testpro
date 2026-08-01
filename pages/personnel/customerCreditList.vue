<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="客户积分列表" rightBtn="积分管理" @rightClick="handleEdit" :showBack="true"></bc-title>
		<u-sticky :offsetTop="statusBarHeight + 44">
			<SelectTime :value2.sync="value2" @selectTime1="handleSelectTime1" @selectTime2="handleSelectTime2" :isSearch="isSearch" :value1.sync="value1" :time1.sync="time1" :time2.sync="time2" @search="handleSearch"></SelectTime>
		</u-sticky>
		<view class="content">
			<view class="item" v-for="item in customerList" :key="item.id" @click="handleClick(item.relation_order_id)">
				<view class="text">
					<text>客户名称:</text>
					<text>{{item.customer_name}}</text>
				</view>
				<view class="text">
					<text>订单创建时间:</text>
					<text>{{item.c_time}}</text>
				</view>
				<view class="text">
					<text>积分:</text>
					<text style="color: #6cd12d;">{{item.credit}}</text>
				</view>
				<view class="text">
					<text>备注:</text>
					<text>{{item.note}}</text>
				</view>
			</view>
			<bc-loadmore style="background-color: #fff;" :status="loadStatus" @load="load"></bc-loadmore>
		</view>
		<bc-popup :show="showCredit" mode="center" round="20rpx" @close="showCredit = false">
			<view class="pop">
				<view class="pop_box">
					<view class="pop_box_item bc-must-form">
						<text>类型:</text>
						<u-radio-group v-model="type" activeColor="#00c250" placement="column">
						    <u-radio style="margin-bottom: 20rpx;" shape="circle" label="赠送积分" :name="1"></u-radio>
						    <u-radio shape="circle" label="使用积分" :name="2"></u-radio>
						</u-radio-group>
					</view>
					<view class="pop_box_item bc-must-form">
						<text>客户积分:</text>
						<u-input v-model="creditValue" type="number"  placeholder="请输入积分" border="bottom" clearable></u-input>
					</view>
					<view class="pop_box_item">
						<text>备注:</text>
						<!-- <u-input v-model="paramsUpdate.note" type="text"  placeholder="请输入备注" border="bottom" clearable></u-input> -->
						<textarea confirmType="done" :autoHeight="true" v-model="paramsUpdate.note" border="bottom" placeholder="请输入备注"></textarea>
					</view>
					<view class="btn11" @click="addData">
						确认
					</view>
				</view>
			</view>
		</bc-popup>
	</view>
</template>

<script defer>
	import SelectTime from './component/selectTime.vue'
	import {
		customerCreditList,
		customerCreditUpdate
	} from '@/api/user.js'
	export default {
		components:{
			SelectTime
		},
		data() {
			return {
				statusBarHeight: 0,
				loadStatus: 'loading',
				params: {
                    customer_id: "",
                    desc: "123",
                    order_by: "",
                    page: 1,
                    size: 20,
                    status: 1,
                    start_date: "",
                    end_date: "",
                    keyword: ""
                },
				paramsUpdate:{
					customer_id: "",
					credit: "",
					note: ""
				},
				customerList:[],
				value1: Date.now(),
				value2: "",
				time1: '',
				time2: '',
				isSearch: false,
				showCredit: false,
				type: 1,
				creditValue: ''
			};
		},
		onLoad(options) {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.params.customer_id = options.id
			this.paramsUpdate.customer_id = options.id
			this.getCustomerCreditList()
		},
		onReachBottom() {
			if (this.loadStatus != 'loadmore') {
				return false
			}
			this.loadStatus = 'loading'
			this.params.page += 1
			setTimeout(() => {
				this.getCustomerCreditList()
			}, 100);
		},
		// 下拉刷新
		onPullDownRefresh() {
			this.params.page = 1
			setTimeout(() => {
				this.getCustomerCreditList()
			}, 100);
			uni.stopPullDownRefresh(); //停止刷新
		},
		methods: {
			addData(){
				if(!this.creditValue.trim()){
					uni.$u.toast('请输入积分');
					return
				}
				if(this.type === 2){
					this.paramsUpdate.credit = -this.creditValue
				}else{
					this.paramsUpdate.credit = Number(this.creditValue)
				}
				customerCreditUpdate(this.paramsUpdate).then(res =>{
					uni.$u.toast(this.type === 1 ? '赠送成功' : '使用成功');
					this.showCredit = false
					this.creditValue = ''
					this.paramsUpdate.note = ''
					this.params.page = 1
					this.customerList = []
					this.getCustomerCreditList()
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
			handleSelectTime1(e){
				this.time1 = this.getTime(e.value)
				this.value1 = e.value
			},
			handleSelectTime2(e){
				this.time2 = this.getTime(e.value)
				this.value2 = e.value
			},
			handleSearch(data){
				const {start_date,end_date} = data
				this.params.start_date = start_date ? start_date : this.params.start_date
				this.params.end_date = end_date ? end_date : this.params.end_date
				this.params.page = 1
				this.customerList = []
				this.getCustomerCreditList()
			},
			goBack() {
				uni.navigateBack({
					data: 1
				})
			},
			handleEdit() {
				this.showCredit = true
			},
			handleClick(id){
				if(!id) return
				uni.navigateTo({
					url: `/pages/order/orderDetail?id=${id}&type=sales`
				})
			},
			getCustomerCreditList() {
				this.loadStatus = 'loading'
				customerCreditList(this.params).then(res => {
					if (this.params.page == 1) {
						this.customerList = res.list
					} else {
						this.customerList = [...this.customerList, ...res.list]
					}
					if (this.customerList.length === 0) {
						this.loadStatus = 'empty';
					} else if (res.list.length < this.params.size) {
						this.loadStatus = 'nomore';
					} else if (res.count === this.customerList.length) {
						this.loadStatus = 'nomore';
					} else {
						this.loadStatus = 'loadmore';
					}
				}).catch(err =>{
					uni.$u.toast(err.msg);
				})
			},
			load() {
				this.getCustomerCreditList()
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box {
		.content {
			width: 100%;
			background-color: #fff;
            
			.item {
				padding: 20rpx;
				font-size: 26rpx;
				color: #333;
				box-sizing: border-box;
				border-bottom: 1rpx dashed #ccc;
			
				.text {
					padding: 5rpx 0rpx;
					box-sizing: border-box;
					font-size: 25rpx;
			        display: flex;
					align-items: center;
					justify-content: space-between;
					text:nth-child(1) {
						display: inline-block;
						width: 200rpx;
					}
					text:nth-child(2) {
						display: inline-block;
						flex: 1;
					}
				}
			
				.name {
					background-color: #f8f8f8;
					padding: 5rpx 0rpx;
					box-sizing: border-box;
				}
			}
		}
		.pop {
			padding: 30rpx 40rpx 40rpx 40rpx;
			width: 75vw;
			box-sizing: border-box;
			.pop_box{
				font-size: 26rpx;
				.pop_box_item{
					margin-bottom: 10rpx;
					display: flex;
					align-items: center;
					justify-content: space-between;
					text{
						display: inline-block;
						width: 180rpx;
					}
					textarea{
						flex: 1;
						padding: 10rpx 18rpx;
						box-sizing: border-box;
						font-size: 25rpx;
						border-bottom: 1rpx solid #c0c4cc;
						max-height: 200rpx;
						overflow-y: scroll;
					}
					/deep/ .input-placeholder{
						color: #808080 !important;
					}
				}
				.btn11{
					margin-top: 40rpx;
					width: 100%;
					height: 80rpx;
					line-height: 80rpx;
					text-align: center;
					color: #fff;
					background-color: #00a0ac;
					border-radius: 20rpx;
				}
			}
		}
	}
</style>