export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.agisoft.com/downloads/installer/',
		regex: /download\.agisoft\.com\/delighter_(\d+_\d+_\d+)_x64\.msi/i,
	},
	version: '{version|_|.}',
	urls: ['https://download.agisoft.com/delighter_{version}_x64.msi'],
});
