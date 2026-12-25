export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'commercialhaskell',
		repo: 'stack',
	},
	urls: [
		'https://github.com/commercialhaskell/stack/releases/download/v{version}/stack-{version}-windows-x86_64-installer.exe',
	],
});
