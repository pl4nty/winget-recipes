export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'btsouth',
		repo: 'toolport',
	},
	urls: [
		'https://github.com/btsouth/toolport/releases/download/v{version}/Toolport_{version}_x64-setup.exe',
	],
});
