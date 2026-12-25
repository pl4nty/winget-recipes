export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vcvrack.com/Rack',
		regex: /\/downloads\/RackFree-(\d+(?:\.\d+)+)-win-x64\.exe/i,
	},
	urls: ['https://vcvrack.com/downloads/RackFree-{version}-win-x64.exe'],
});
