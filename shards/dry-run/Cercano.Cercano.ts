export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cercano-ai',
		repo: 'Cercano',
	},
	urls: [
		'https://github.com/cercano-ai/Cercano/releases/download/v{version}/cercano-{version}-windows-x64.zip',
	],
});
