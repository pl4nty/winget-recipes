export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Stirling-Tools',
		repo: 'Stirling-PDF',
	},
	urls: [
		'https://github.com/Stirling-Tools/Stirling-PDF/releases/download/v{version}/Stirling-PDF-windows-x86_64.msi',
	],
});
