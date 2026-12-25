export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://downloads.scratch.mit.edu/link/windows.zip'],
		regex: /\/link\/scratch-link-windows-(\d+(?:\.\d+)+)\.zip$/i,
	},
	version: '{version}.0',
});
