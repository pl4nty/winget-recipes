export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'andre487',
		repo: 'WindowsMegaProxy',
	},
	urls: [
		'https://github.com/andre487/WindowsMegaProxy/releases/download/v{version}/WindowsMegaProxy-{version}-win-x64-setup.exe',
	],
});
