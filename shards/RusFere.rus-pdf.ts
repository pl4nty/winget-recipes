export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'utarn',
		repo: 'rus-pdf',
	},
	urls: [
		'https://github.com/utarn/rus-pdf/releases/download/v{version}/rus-pdf-editor-win-x64-setup.exe',
	],
});
