export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fadeltd',
		repo: 'pdfunlock',
	},
	urls: [
		'https://github.com/fadeltd/pdfunlock/releases/download/v{version}/pdfunlock_Windows_x86_64.zip',
	],
});
