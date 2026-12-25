export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fioletoven',
		repo: 'b4n',
	},
	urls: [
		'https://github.com/fioletoven/b4n/releases/download/{github.rawTag}/b4n-{version}-x86_64-windows.zip',
	],
});
