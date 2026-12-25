export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tonhowtf',
		repo: 'omniget',
	},
	urls: [
		'https://github.com/tonhowtf/omniget/releases/download/v{version}/omniget_{version}_x64-setup.exe',
	],
});
