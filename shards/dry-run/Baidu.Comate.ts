export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://comate-ide.cdn.bcebos.com/updates/stable/win32/x64/user/latest.json',
		path: 'productVersion',
	},
	urls: ['url'],
});
