export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'layerssss',
		repo: 'manager-for-upyun',
	},
	urls: [
		'https://github.com/layerssss/manager-for-upyun/releases/download/v{version}/manager-for-upyun-Setup-{version}.exe',
	],
});
