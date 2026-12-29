export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://cdn.wostatic.cn/dist/installers/electron-versions.json',
		path: 'win.version',
	},
	urls: ['https://cdn.wostatic.cn/dist/installers/wolai.Setup.{version}.exe'],
});
