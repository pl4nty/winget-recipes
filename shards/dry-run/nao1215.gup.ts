export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nao1215',
		repo: 'gup',
	},
	urls: [
		'https://github.com/nao1215/gup/releases/download/v{version}/gup_{version}_windows_arm64.zip',
		'https://github.com/nao1215/gup/releases/download/v{version}/gup_{version}_windows_amd64.zip',
	],
});
