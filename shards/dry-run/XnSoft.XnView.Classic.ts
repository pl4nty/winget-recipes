export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.xnview.com/old_versions/XnView_Classic/',
		regex: /XnView_Classic-(\d+(?:\.\d+)+)-win-full\.exe/i,
	},
	urls: [
		'https://download.xnview.com/old_versions/XnView_Classic/XnView_Classic-{version}-win-full.exe',
	],
});
