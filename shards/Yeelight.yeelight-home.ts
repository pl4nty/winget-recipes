export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Yeelight',
		repo: 'yeelight-home',
	},
	urls: [
		'https://github.com/Yeelight/yeelight-home/releases/download/v{version}/yeelight-home-windows-arm64.zip',
		'https://github.com/Yeelight/yeelight-home/releases/download/v{version}/yeelight-home-windows-amd64.zip',
	],
});
