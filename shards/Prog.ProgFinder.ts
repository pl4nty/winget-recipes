export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.progdvb.com/prog_sat_finder.html',
		regex: /files\.progdvb\.com\/progfinder\/ProgFinderSetup(\d+\.\d+)x64\.exe/i,
	},
	urls: [
		'https://files.progdvb.com/progfinder/ProgFinderSetup{version}x86.exe',
		'https://files.progdvb.com/progfinder/ProgFinderSetup{version}x64.exe',
	],
});
