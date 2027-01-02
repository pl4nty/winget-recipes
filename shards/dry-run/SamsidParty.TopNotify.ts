export default defineShard({
	strategy: 'github-release',
	version: '{version}.0',
	github: {
		owner: 'SamsidParty',
		repo: 'TopNotify',
	},
	urls: [
		'https://github.com/SamsidParty/TopNotify/releases/download/{version}/TopNotify.Msix',
		'https://github.com/SamsidParty/TopNotify/releases/download/{version}/TopNotify.ARM64.Msix',
	],
});
