export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PHUICMT',
		repo: 'hakari',
	},
	urls: [
		'https://github.com/PHUICMT/hakari/releases/download/v{version}/Hakari-{version}-win-x64.zip',
	],
});
