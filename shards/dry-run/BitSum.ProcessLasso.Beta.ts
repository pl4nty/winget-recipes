export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://dl.bitsum.com/files/processlasso-releases.json',
		regex: /"version":\s*"(\d+(?:\.\d+)+)",\s*"channel":\s*"beta"/i,
	},
	urls: ['https://dl.bitsum.com/files/beta/processlassosetup64.exe'],
});
