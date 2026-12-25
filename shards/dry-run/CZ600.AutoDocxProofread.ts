export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CZ600',
		repo: 'AutoDocxProofread',
	},
	urls: [
		'https://github.com/CZ600/AutoDocxProofread/releases/download/v{version}/AutoDocxProofreading.Setup.{version}.exe',
	],
});
