export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.doubao.com/service/settings/v3/?runtime=native&aid=1044603&channel=win&device_platform=pc&brand=doubaowork&language=zh&update_channel=release',
		path: 'data.settings.saman_update_address.force_version',
	},
	urls: [
		'https://lf-flow-web-cdn.doubao.com/obj/flow-doubao/doubao_pc/{version}/DoubaoWork_installer_{version}.exe',
		'https://lf-flow-web-cdn.doubao.com/obj/flow-doubao/doubao_pc/{version}/DoubaoWork_Arm64_installer_{version}.exe',
	],
});
