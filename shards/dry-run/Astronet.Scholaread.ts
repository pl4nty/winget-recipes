export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.scholaread.com/api/configs/version',
		path: 'data.pc.the_latest_version',
	},
	urls: [
		'https://cdn.scholaread.com/assets/pc-releases/{version}/com/Scholaread-win-x64-{version}.exe',
		'https://cdn.scholaread.cn/assets/pc-releases/{version}/cn/Scholaread-win-x64-{version}.exe',
	],
});
