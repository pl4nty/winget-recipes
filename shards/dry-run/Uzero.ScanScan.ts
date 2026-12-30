export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://cdn.desktop.baimiaoapp.com/updater/update.json',
		path: 'name',
	},
	urls: ['https://cdn.desktop.baimiaoapp.com/updater/download/v{version}/baimiao_windows.zip'],
});
