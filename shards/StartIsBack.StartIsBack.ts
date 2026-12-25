export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.startisback.com/',
		regex: /Version \+\+(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://startisback.sfo3.cdn.digitaloceanspaces.com/StartIsBackPlusPlus_setup.exe'],
});
