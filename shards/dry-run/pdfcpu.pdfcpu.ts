export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pdfcpu',
		repo: 'pdfcpu',
	},
	urls: [
		'https://github.com/pdfcpu/pdfcpu/releases/download/v{version}/pdfcpu_{version}_Windows_i386.zip',
		'https://github.com/pdfcpu/pdfcpu/releases/download/v{version}/pdfcpu_{version}_Windows_x86_64.zip',
	],
});
