export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '4gray',
		repo: 'iptvnator',
	},
	urls: [
		'https://github.com/4gray/iptvnator/releases/download/v{version}/iptvnator-{version}-windows-x64-setup.exe',
	],
});
