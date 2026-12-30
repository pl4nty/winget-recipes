export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://branchblocks.weebly.com/uploads/1/3/0/3/13031473/branch.zip'],
	state: {
		source: 'response-header',
		url: 'https://branchblocks.weebly.com/uploads/1/3/0/3/13031473/branch.zip',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://branchblocks.weebly.com/branch-for-windows.html',
	},
});
