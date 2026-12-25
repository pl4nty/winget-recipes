export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TermoraDev',
		repo: 'termora',
	},
	urls: [
		'https://github.com/TermoraDev/termora/releases/download/{version}/termora-{version}-windows-x86-64.exe',
	],
});
