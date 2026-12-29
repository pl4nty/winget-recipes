export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bialet',
		repo: 'bialet',
	},
	urls: [
		'https://github.com/bialet/bialet/releases/download/v{version}/bialet-v{version}-windows-x86_64.zip',
	],
});
