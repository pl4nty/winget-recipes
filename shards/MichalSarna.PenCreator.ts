export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'michalsarna',
		repo: 'PenCreator',
	},
	urls: [
		'https://github.com/michalsarna/PenCreator/releases/download/v{version}/pencreator-v{version}-windows-x86_64-setup.exe',
	],
});
