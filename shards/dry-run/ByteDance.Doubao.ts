export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.doubao.com/service/settings/v3/?device_platform=web&brand=doubao&aid=582478',
		path: 'data.settings.saman_update_address.version',
	},
	urls: [
		'https://lf-flow-web-cdn.doubao.com/obj/flow-doubao/doubao_pc/{version}/Doubao_installer_{version}.exe',
		'https://lf-flow-web-cdn.doubao.com/obj/flow-doubao/doubao_pc/{version}/Doubao_Arm64_installer_{version}.exe',
	],
});
