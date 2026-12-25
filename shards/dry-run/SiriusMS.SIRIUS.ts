export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sirius-ms',
		repo: 'sirius',
	},
	urls: [
		'https://github.com/sirius-ms/sirius/releases/download/v{version}/sirius-{version}-win-x64.msi',
	],
});
