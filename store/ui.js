export default {
	namespaced: true,
	state: {
		toast: null,
		modal: false,
		modalConfig: {},
		loading: false,
		loadingTimer: null, // 加载中定时器
		updateModal: null
	},
	mutations: {
		showToast(state, config) {
			for (let key in config) {
				if (config[key] === undefined) {
					delete config[key];
				}
			}

			let callback = config.callback;
			config.callback = () => {
				state.toast = null;
				if (typeof callback === "function") {
					callback
				}
			}

			state.toast = config;
		},
		setModal(state, config) {
			state.modal = !!config;
			state.modalConfig = config;
		},
		hideModal(state) {
			state.modal = false;
		},
		setLoading(state, isLoading) {
			state.loading = isLoading;
			if (isLoading) {
				state.loadingTimer = setTimeout(() => {
					state.loading = false;
				}, 8000)
			} else {
				clearTimeout(state.loadingTimer)
			}
		},
		setUpdateModal(state, config) {
			state.updateModal = config;
		}
	},
	actions: {
		showModal({
			state,
			commit
		}, config = {}) {
			return new Promise((resolve, reject) => {
				for (let key in config) {
					if (config[key] === undefined) {
						delete config[key];
					}
				}
		
				config.confirm = resolve;
				config.cancel = reject;
				commit("setModal", config)
			})
		}
	}
}
