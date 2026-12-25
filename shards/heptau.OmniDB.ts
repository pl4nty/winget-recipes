export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'heptau',
		repo: 'omnidb',
	},
	urls: ['https://github.com/heptau/omnidb/releases/download/v{version}/OmniDB-win-x64-setup.exe'],
});
