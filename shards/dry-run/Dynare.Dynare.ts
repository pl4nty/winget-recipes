export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.dynare.org/release/windows/',
		regex: /dynare-(\d+(?:\.\d+)+)-win\.exe/i,
	},
	urls: ['https://www.dynare.org/release/windows/dynare-{version}-win.exe'],
});
