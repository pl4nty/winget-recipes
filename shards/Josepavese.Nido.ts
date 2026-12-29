export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Josepavese',
		repo: 'nido',
	},
	urls: [
		'https://github.com/Josepavese/nido/releases/download/v{version}/nido-windows-amd64.zip',
	],
});
