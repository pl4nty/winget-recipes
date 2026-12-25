export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://dl.yachito.com/latest.json',
		path: 'windows.version',
	},
	urls: ['https://dl.yachito.com/Yachito_{version}_x64-setup.exe'],
});
