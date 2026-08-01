<template>
	<view class="bc-p-20">
		<view v-if="list.length">
			<u-swiper :list="adSwiper" @click="toAdLink" :height="height"></u-swiper>
		</view>
		<bc-null v-else text="暂无数据"></bc-null>
	</view>
</template>

<script>
	import {
		getAdList
	} from '@/api/ad.js'
	export default {
		data() {
			return {
				list: []
			}
		},
		props: {
			// list: {
			// 	type: Array,
			// 	default: () => []
			// },
			extensionType: {
				type: String,
				default: ''
			},
			classifyId: {
				type: String,
				default: ''
			},
			cityCode: {
				type: String,
				default: ''
			},
			adCode: {
				type: String,
				default: ''
			},
			height: {
				type: [String, Number]
			}
		},
		computed: {
			adSwiper() {
				return this.list.map(el => {
					el.image = el.image || el.advert_img
					return el
				});
			}
		},
		created() {
			this.getAdList()
		},
		methods: {
			getAdList() {
				if (this.adCode) {
					getAdList({
						advert_location_code_list: [this.adCode],
						extension_classify_levl: this.classifyId,
						extension_type: this.extensionType,
						city_code: this.cityCode
					}).then(res => {
						console.log('广告', res)
						this.list = res[`${ this.adCode }`]
					}).catch(err => {
						console.log(err)
					})
				}
			},
			toAdLink(index) {
				let item = this.list[index];
				let value = item.advert_url
				console.log(item)
				if (value === '/origin_place_html/select') {
					this.$Router.push({
						name: 'originSelect'
					});

				} else if (value === '/profession_market_html/select') {
					this.$Router.push({
						name: 'marketSelect'
					});
				} else if (value.indexOf('/origin_place_html/index?market_id=') !== -1) { // 具体原产地
					const market_id = value.split('/origin_place_html/index?market_id=')[1]
					this.$Router.push({
						path: '/pages/originMarket/origin/origin',
						query: {
							market_id: market_id
						}
					});
				} else if (value.indexOf('/profession_market_html/index?market_id=') !== -1) { // 具体专业市场
					const market_id = value.split('/profession_market_html/index?market_id=')[1]
					this.$Router.push({
						path: '/pages/originMarket/market/market',
						query: {
							market_id: market_id
						}
					});
				} else if (value.indexOf('/business_opportunity/product_detail?org_id=') !== -1) { //具体店铺
					const org_id = value.split('/business_opportunity/product_detail?org_id=')[1]
					this.$Router.push({
						path: '/pages/price/store',
						query: {
							org_id: org_id
						}
					});
				} else if (value.indexOf('/business_market/product/detail/') !== -1) { // 具体公域商品
					let [url, query] = value.split('?')
					console.log(url, query)
					url = url.slice(0, url.length - 1) // 去除最后的 /
					const product_id = url.slice(url.lastIndexOf('/') + 1)
					const index = query.indexOf('&')
					const org_id = query.slice(0, index).split('=')[1]
					const unit_id = query.slice(index).split('=')[1]

					uni.navigateTo({
						url: `/pages/nongzi/product/publicProductDetail?product_id=${product_id}&org_id=${org_id}&unit_id=${unit_id}`,
					})
				} else if (value.indexOf('/business_opportunity/product_list') !== -1) { // 具体公域商品
					const [url, query] = value.split('?')
					const index = query.indexOf('&')
					const lastIndex = query.lastIndexOf('&')
					const classify_id = query.slice(0, index).split('=')[1]
					const classify_lev1_dict_id = query.slice(index, lastIndex).split('=')[1]
					const classify_dict = query.slice(lastIndex).split('=')[1]

					this.$Router.push({
						path: '/pages/public/search',
						query: {
							classify_id,
							classify_lev1_dict_id,
							classify_dict
						}
					})
				} else if (value) {
					this.$Router.push({
						path: '/pages/webview/webview',
						query: {
							type: 'all',
							src: value
						}
					})
				}
			}
		}
	}
</script>

<style>
</style>
