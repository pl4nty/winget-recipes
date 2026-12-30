export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sevenam',
		repo: 'gitraffe',
	},
	urls: [
		'https://github.com/sevenam/gitraffe/releases/download/v{version}/gitraffe-windows-amd64.exe',
	],
});
