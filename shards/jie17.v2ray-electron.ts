export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jie-lyu',
		repo: 'v2ray-electron',
	},
	urls: [
		'https://github.com/jie-lyu/v2ray-electron/releases/download/{github.rawTag}/V2Ray-Electron-Setup-{version}.exe',
	],
});
