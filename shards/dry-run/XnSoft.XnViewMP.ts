export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://download.xnview.com/old_versions/XnView_MP/',
		regex: /XnView_MP-(\d+(?:\.\d+)+)-win-x64\.exe/i,
	},
	urls: [
		'https://download.xnview.com/old_versions/XnView_MP/XnView_MP-{version}-win-x64.exe',
		'https://download.xnview.com/old_versions/XnView_MP/XnView_MP-{version}-win-x64.zip',
	],
});
