export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://kite.kitlib.cn/app/updater.json',
		path: 'version',
	},
	urls: ['https://kite.kitlib.cn/app/v{version}/kite_{version}_x64-setup.exe'],
});
