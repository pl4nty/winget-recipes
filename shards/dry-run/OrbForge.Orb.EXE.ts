export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://orb.net/the-forge/changelog',
		regex: /:"macos",semver:"(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://pkgs.orb.net/earlyaccess/windows/Orb-installer.exe'],
});
