export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cemu-project',
		repo: 'Cemu',
	},
	urls: [
		'https://github.com/cemu-project/Cemu/releases/download/{github.rawTag}/cemu-{version}-windows-x64.zip',
	],
});
