export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dialga-cmd',
		repo: 'LucidGrasp',
	},
	urls: [
		'https://github.com/dialga-cmd/LucidGrasp/releases/download/v{version}/LucidGrasp_Setup_x64.exe',
	],
});
