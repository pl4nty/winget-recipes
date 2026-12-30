export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'smol-machines',
		repo: 'smolvm',
	},
	urls: [
		'https://github.com/smol-machines/smolvm/releases/download/v{version}/smolvm-{version}-windows-x86_64.zip',
	],
});
