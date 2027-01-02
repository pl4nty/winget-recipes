export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'huvubb',
		repo: 'system-toolbox',
	},
	urls: [
		'https://github.com/huvubb/system-toolbox/releases/download/v{version}/system-toolbox-windows.zip',
	],
});
