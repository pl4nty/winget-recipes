export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DimonSmart',
		repo: 'PdfCropper',
	},
	urls: [
		'https://github.com/DimonSmart/PdfCropper/releases/download/v{version}/PdfCropper.Cli-win-x64.exe',
	],
});
