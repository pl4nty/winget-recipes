export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://r1ch.net/projects/forcebindip',
		regex: /ForceBindIP-(\d+(?:\.\d+)+)-Setup\.exe/i,
	},
	urls: ['https://r1ch.net/assets/forcebindip/ForceBindIP-{version}-Setup.exe'],
});
