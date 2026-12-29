export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://solacesoftware.smilingface.cloud/products/solace-cursors',
		regex: />New\s*in\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://solacesoftware.smilingface.cloud/trials/solace-cursors/Solace-Cursors-{version}-Trial-Windows-x64.zip',
	],
});
