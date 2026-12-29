export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nzbfast',
		repo: 'nzbfast',
	},
	urls: [
		'https://github.com/nzbfast/nzbfast/releases/download/v{version}/nzbfast-{version}-windows-x64-setup.exe',
	],
});
