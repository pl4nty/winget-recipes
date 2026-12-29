export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://orb.net/the-forge/changelog',
		regex: /:"macos",semver:"(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://pkgs.orb.net/stable/windows/orb-{version}.0.msix'],
});
