export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sanford',
		repo: 'lshn',
	},
	urls: [
		'https://github.com/sanford/lshn/releases/download/v{version}/lshn-windows-x64.zip',
	],
});
