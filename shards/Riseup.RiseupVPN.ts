export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://downloads.leap.se/RiseupVPN/windows/lastver',
		regex: /^\s*(\d+(?:\.\d+)+)\s*$/i,
	},
	urls: ['https://downloads.leap.se/RiseupVPN/windows/RiseupVPN-installer-{version}.exe'],
});
