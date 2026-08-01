<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
	<view class="box">
		<bc-title title="设置角色权限" :showBack="true"></bc-title>
		<view class="content">
			<view class="change1">
				<!-- #ifdef APP-PLUS -->
				<u-sticky>
					<view class="title" @click="handleClick">
						<text>修改角色信息</text>
						<u-icon name="arrow-right" color="#fff" size="40rpx"></u-icon>
					</view>
				</u-sticky>
				<!-- #endif -->
				<!-- #ifdef H5 -->
				<view class="title" @click="handleClick">
					<text>修改角色信息</text>
					<u-icon name="arrow-right" color="#fff" size="40rpx"></u-icon>
				</view>
				<!-- #endif -->
				
				<view class="item" v-for="(item,index) in permissionModuleList" :key="item.id">
					<view class="text">
						<view class="text_name">
							{{item.permission_module_name}}
						</view>
						<view class="change_all">
							<checkbox-group @change="handleChangeAll($event, index)">
								<checkbox :value="item.permission_module_name" :checked="item.checkAll"/>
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
		getRolePermission,
		setRolePermission
	} from '@/api/role.js'
	export default {
		data() {
			return {
				permissionList: [],
				permissionModuleList: [],
				checkboxValue1: [],
				role_id: ''
			}
		},
		onLoad(options) {
			this.role_id = options.id
			this.getRolePermission(this.role_id)
		},
		methods: {
			handleClick(){
				uni.navigateTo({
					url: "/pages/role/addRole?id=" + this.role_id
				})
			},
			handleCommit() {
				let newArr = []
				this.permissionModuleList.forEach(item =>{
					newArr = Array.from(new Set(newArr.concat(item.selectId)))
				})
				setRolePermission({"role_id": this.role_id, 'permission_list': newArr}).then(res =>{
					uni.$u.toast(res.msg);
					setTimeout(() =>{
						var pages = getCurrentPages();
						var prevPage = pages[pages.length - 2]; //上一个页面
						prevPage.$vm.sendRefresh(res); // sendRole是A页面自定义的方法
						uni.navigateBack()
					},300)
				}).catch(err => {
					uni.$u.toast(err.msg);
				})
			},
			handleChangeAll(e, index){
 				if(e.detail.value.length > 0){
 					let newArr = []
 					this.permissionModuleList[index].child.forEach(item => {
 						item.is_checked = true
 						newArr.push(item.id)
 					})
 					this.permissionModuleList[index].selectId = newArr
 					this.permissionModuleList[index].checkAll = true
 				}else{
 					this.permissionModuleList[index].child.forEach(item => {
						item.is_checked = false
 					})
					let Index = this.permissionModuleList[index].selectId = []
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
			getRolePermission(id){
				getRolePermission({"role_id": id}).then(res =>{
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
 						item.child.forEach(childItem =>{
 							if(childItem.is_checked){
 								item.selectId.push(childItem.id.toString())
 							}
 						})
 					})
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
	.box {
		.content {
			padding: 0rpx 20rpx 200rpx 20rpx;
			box-sizing: border-box;
			width: 100%;
			font-size: 26rpx;
			color: #333;
			
			.change1{
				.title{
					padding: 20rpx;
					box-sizing: border-box;
					display: flex;
					align-items: center;
					justify-content: space-between;
					background: linear-gradient(90deg, #00b0f0 6%, #2dbdf2 25%, #57c9f4 45%, #8cd8f6 55%, #bfe7f8 94%);
					border-radius: 30rpx;
					color: #fff;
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