export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'danyblitz-bit',
		repo: 'pdf-metaclean',
	},
	urls: [
		'https://github.com/danyblitz-bit/pdf-metaclean/releases/download/v{version}/pdf-metaclean.exe',
	],
});
