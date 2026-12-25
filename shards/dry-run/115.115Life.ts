export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://appversion.115.com/1/web/1.0/api/getMultiVer',
		path: 'data.115Life_Windows_X64.version_code',
	},
	urls: ['data.115Life_Windows_X64.version_url'],
});
