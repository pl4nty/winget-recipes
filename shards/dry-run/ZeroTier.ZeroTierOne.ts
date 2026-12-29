export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.zerotier.com/download',
		regex: /<p>Version\s*\d+\.\d+\.\d+–(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.zerotier.com/RELEASES/{version}/dist/ZeroTierOne.msi'],
});
