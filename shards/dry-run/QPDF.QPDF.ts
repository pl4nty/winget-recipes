export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qpdf',
		repo: 'qpdf',
	},
	urls: ['https://github.com/qpdf/qpdf/releases/download/v{version}/qpdf-{version}-msvc64.exe'],
});
