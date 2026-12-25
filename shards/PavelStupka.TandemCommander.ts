export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tandemcommander',
		repo: 'tandemcommander',
	},
	urls: [
		'https://github.com/tandemcommander/tandemcommander/releases/download/v{version}/tandemcommander-{version}-x64-setup.exe',
	],
});
