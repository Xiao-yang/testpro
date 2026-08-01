<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="设置用户权限" rightBtn="添加角色" @rightClick="handleGo" :showBack="true"></bc-title>
		<!-- #ifdef APP-PLUS -->
		<u-sticky :offsetTop="statusBarHeight + 44">
			<view class="tab">
				<u-tabs :current="current" :list="list" @click="handleClickTab" lineHeight="4rpx" lineWidth="160rpx" lineColor="#00a0ac"></u-tabs>
			</view>
		</u-sticky>
		<!-- #endif -->
		<!-- #ifdef H5 -->
		<view class="tab">
			<u-tabs :current="current" :list="list" @click="handleClickTab" lineHeight="4rpx" lineWidth="160rpx" lineColor="#00a0ac"></u-tabs>
		</view>
		<!-- #endif -->
		<view class="content">
			<view class="change1" v-if="current === 0">
				<view class="item" v-for="(item,index) in permissionModuleList" :key="item.id">
					<view class="text">
						<view class="text_name">
							{{item.permission_module_name}}
						</view>
						<view class="change_all">
							<checkbox-group @change="handleChangeAll($event, index)">
								<checkbox :value="item.permission_module_name" :checked="item.checkAll" :disabled="item.disId.length === item.child.length"/>
							</checkbox-group>
						</view>
					</view>
					<checkbox-group @change="handleChange($event, index)" v-if="item.child && item.child.length > 0">
						<view class="child" v-for="it in item.child" :key="it.id">
							<text>{{it.permission_name}}</text>
							<checkbox :value="it.id.toString()" :checked="it.is_checked" :disabled="!it.modify" />
						</view>
					</checkbox-group>
				</view>
			</view>
			<view class="change1" v-else>
				<view class="radio">
					<radio-group @change="radioChange">
						<view class="radio_item" v-for="(item,index) in roleList" :key="item.role_id">
							<view class="" @click="handleSetting(item.role_id)">
								<image v-if="item.role_image" :src="item.role_image" mode=""></image>
								<image v-else src="/static/images/status/noimg.png" mode=""></image>
							</view>
							<view class="info" @click="handleSetting(item.role_id)">{{item.role_name}}</view>
							<view>
								<radio :value="item.role_id.toString()" :checked="item.change"/>
							</view>
						</view>
					</radio-group>
				</view>	
			</view>
		</view>
		<view class="btn">
			<view class="" @click="handleCommit">
				确认
			</view>
		</view>
	</view>
</template>

<script>
	import {
		getUserPermission,
		setUserPermission,
		setUserRole,
		roleList
	} from '@/api/role.js'
	export default {
		data() {
			return {
				statusBarHeight: 0,
				permissionList: [],
				permissionModuleList: [],
				checkboxValue1: [],
				user_id: '',
				list: [{
					name: '模块权限管理',
				}, {
					name: '角色管理'
				}],
				current: 0,
				roleList: [],
				radioValue: 0,
				changeRadio: '',
				params: {
					company_id: uni.getStorageSync('userInfo').user_company_id,
					status: 1,
					desc: "",
					order_by: "",
					page: 1,
					size: 10000,
					keyword: ""
				},
			}
		},
		onLoad(options) {
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			this.user_id = options.id
			this.getUserPermission(this.user_id)
		},
		onShow() {
			if(uni.getStorageSync('isUpdateRole')){
				this.params.page = 1
				this.getRoleList()
				uni.removeStorageSync('isUpdateRole')
			}
		},
		methods: {
			sendRefresh(){
				this.getUserPermission(this.user_id)
			},
			sendRole(){
				this.params.page = 1
				this.getRoleList()
			},
			radioChange(e){
				this.radioValue = e.detail.value
			},
			handleGo() {
				uni.navigateTo({
					url: "/pages/role/addRole"
				})
			},
			handleSetting(id){
				uni.navigateTo({
					url: "/pages/role/settingRole?id=" + id
				})
			},
			handleCommit() {
				if(this.current === 0){
					let newArr = []
					this.permissionModuleList.forEach(item =>{
						newArr = Array.from(new Set(newArr.concat(item.selectId)))
					})
					setUserPermission({"user_id": this.user_id, 'permission_list': newArr}).then(res =>{
						uni.$u.toast(res.msg);
						setTimeout(() =>{
							uni.navigateBack()
						},300)
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				}else{
					setUserRole({"user_id": this.user_id, 'role_id': this.radioValue}).then(res =>{
						uni.$u.toast(res.msg);
						setTimeout(() =>{
							uni.navigateBack()
						},300)
					}).catch(err => {
						uni.$u.toast(err.msg);
					})
				}
			},
			handleChangeAll(e, index){
				if(e.detail.value.length > 0){
					let newArr = []
					this.permissionModuleList[index].child.forEach(item => {
						if(item.modify){
							item.is_checked = true
						}
						newArr.push(item.id)
					})
					this.permissionModuleList[index].selectId = newArr
					this.permissionModuleList[index].checkAll = true
				}else{
					this.permissionModuleList[index].child.forEach(item => {
						if(item.modify){
							item.is_checked = false
							let Index = this.permissionModuleList[index].selectId.findIndex(selectItem => selectItem == item.id)
							this.permissionModuleList[index].selectId.splice(Index, 1)
						}
					})
					this.permissionModuleList[index].checkAll = false
				}
				console.log(this.permissionModuleList[index].selectId);
				console.log(this.permissionModuleList[index]);
			},
			handleChange(e, index) {
				let value = e.detail.value
				this.permissionModuleList[index].selectId = value
				this.permissionModuleList[index].child.forEach(item => item.is_checked = false)
				value.forEach(item =>{
					this.permissionModuleList[index].child.forEach(childItem =>{
						if(item == childItem.id){
							childItem.is_checked = true
						}
					})
				})
				if(this.permissionModuleList[index].child.length === this.permissionModuleList[index].selectId.length){
					this.permissionModuleList[index].checkAll = true
				}else{
					this.permissionModuleList[index].checkAll = false
				}
				console.log(this.permissionModuleList[index]);
			},
			handleClickTab(n){
				this.current = n.index
			},
			getUserPermission(id){
				getUserPermission({"user_id": id}).then(res =>{
					this.permissionModuleList = res.permission_module_list
					this.permissionList = this.handleArr(res.permission_list)
					this.permissionList.forEach(item =>{
						let Index = this.permissionModuleList.findIndex(it => it.permission_module_name === item.permission_module_name)
						if(Index !== -1){
							this.permissionModuleList[Index].child = item.child
						}
					})
					this.permissionModuleList.forEach(item => {
						item.checkAll = item.child.every(everyItem => everyItem.is_checked === true)
						item.selectId = []
						item.disId = []
						item.child.forEach(childItem =>{
							if(childItem.is_checked){
								item.selectId.push(childItem.id.toString())
							}
							if(!childItem.modify){
								item.disId.push(childItem.id.toString())
							}
						})
					})
					res.role_list.forEach(item =>{
						if(item.role_name === res.user_role){
							this.radioValue = item.role_id
						}
					})
					this.changeRadio = res.user_role
					this.getRoleList()
					
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			getRoleList() {
				roleList(this.params).then(res => {
					this.roleList = res.list
					this.roleList.forEach(item => item.change = false)
					if(this.roleList.length > 0){
						let Index = this.roleList.findIndex(item => item.role_id == this.radioValue)
						if(Index !== -1){
							this.roleList[Index].change = true
						}
					}
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleArr(resData){
				let dataInfo = {};
				resData.forEach((item, index) => {
					let { permission_module_name } = item;
					if (!dataInfo[permission_module_name]) {
						dataInfo[permission_module_name] = {
							permission_module_name,			
							child: []
						}
					}
					dataInfo[permission_module_name].child.push(item);
				});
				let list = Object.values(dataInfo); // list 转换成功的数据
				return list
			}
		}
	}
</script>


<style lang="scss" scoped>
	/deep/ .u-tabs__wrapper__nav__item {
		width: 50% !important;
		background-color: #fff;
	}
	.box {
		.tab{
			width: 100%;
			font-size: 28rpx;
			font-weight: bold;
		}
		.content {
			padding: 0rpx 20rpx 200rpx 20rpx;
			box-sizing: border-box;
			width: 100%;
			font-size: 26rpx;
			color: #333;
			
			.change1{
				.title{
					display: flex;
					align-items: center;
					padding: 15rpx;
					box-sizing: border-box;
					font-size: 28rpx;
					font-weight: bold;
					border-bottom: 1rpx solid #666;
					text{
						margin-left: 5rpx;
					}
				}
				.item{
					padding: 20rpx 10rpx;
					box-sizing: border-box;
					width: 100%;
					border-bottom: 1rpx solid #f8f8f8;
					.text{
						display: flex;
						justify-content: space-between;
						align-items: center;
						height: 100%;
						font-weight: bold;
						.text_name{
							
						}
						.change_all{
							
						}
					}
					.child{
						display: flex;
						align-items: center;
						justify-content: space-between;
						padding: 20rpx 50rpx 20rpx 20rpx; 
						box-sizing: border-box;
					}
				}
				.radio{
					/deep/ .u-radio{
						font-size: 26rpx !important;
						padding: 20rpx 0rpx !important;
						border-bottom: 1rpx solid #f8f8f8;
					}
					.radio_item{
						margin-bottom: 20rpx;
						display: flex;
						justify-content: space-between;
						align-items: center;
						image{
							width: 120rpx;
							height: 120rpx;
							border-radius: 50%;
						}
						.info{
							margin-left: 20rpx;
							flex: 1;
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
			background-color: #f8f8f8;
			border-top: 1rpx solid #f8f8f8;
			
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
	}
</style>