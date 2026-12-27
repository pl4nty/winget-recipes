export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://dl.bitsum.com/files/processlasso-releases.json',
		regex: /"version":\s*"(\d+(?:\.\d+)+)",\s*"channel":\s*"final"/i,
	},
	urls: [
		'https://dl.bitsum.com/files/processlassosetup32.exe',
		'https://dl.bitsum.com/files/processlassosetup64.exe',
	],
});
