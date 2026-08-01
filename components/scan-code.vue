<template>
	<page-meta :root-font-size="`${this.$store.state.scaleFontSize}px`"></page-meta>
    <view class="content"></view>
</template>
 
<script>
var main, receiver, filter;
var _codeQueryTag = false;
export default {
    data() {
        return {
            scanCode: ''
        };
    },
    created: function(option) {
        this.initScan();
        this.startScan();
    },
    onHide: function() {
        this.stopScan();
    },
    destroyed: function() {
        /*页面退出时一定要卸载监听,否则下次进来时会重复，造成扫一次出2个以上的结果*/
        this.stopScan();
    },
    methods: {
        initScan() {
			//#ifdef APP-PLUS
			let facilityInfo = uni.getDeviceInfo()
			uni.setStorageSync('DeviceInfo', facilityInfo)
            let _this = this;
            main = plus.android.runtimeMainActivity(); //获取activity
            var IntentFilter = plus.android.importClass('android.content.IntentFilter');
            filter = new IntentFilter();
			let model = facilityInfo.deviceModel.toUpperCase()
			if(model === 'I6310' || model === 'CT58' || model === 'I8310T' || model === 'SQ58' || model === 'CT58S'){
				filter.addAction('android.intent.ACTION_DECODE_DATA'); // 换你的广播动作
			}else if(facilityInfo.deviceModel === 'V2s_STCN'){
				filter.addAction('com.sunmi.scanner.ACTION_DATA_CODE_RECEIVED');
			}else{
				filter.addAction('com.android.server.scannerservice.broadcast'); // 换你的广播动作
			}
            receiver = plus.android.implements('io.dcloud.feature.internal.reflect.BroadcastReceiver', {
                onReceive: function(context, intent) {
                    plus.android.importClass(intent);
					let code = ''
					if(model === 'I6310' || model === 'CT58' || model === 'I8310T' || model === 'SQ58' || model === 'CT58S'){
						code = intent.getStringExtra('barcode_string'); // 换你的广播标签
					}else if(facilityInfo.deviceModel === 'V2s_STCN'){
						code = intent.getStringExtra('data');
					}else{
						code = intent.getStringExtra('scannerdata'); // 换你的广播标签
					}
                    _this.queryCode(code);
                }
            });
			//#endif
        },
        startScan() {
			//#ifdef APP-PLUS
			main.registerReceiver(receiver, filter);
			//#endif
        },
        stopScan() {
			//#ifdef APP-PLUS
			main.unregisterReceiver(receiver);
			//#endif
        },
        queryCode: function(code) {
            //防重复
            if (_codeQueryTag) return false;
            _codeQueryTag = true;
            setTimeout(function() {
                _codeQueryTag = false;
            }, 150);
            var id = code;
            uni.$emit('scancodedate', { code: id });
        }
    }
};
</script>