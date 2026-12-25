export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'filipeclacerda',
		repo: 'lumen',
	},
	urls: [
		'https://github.com/filipeclacerda/lumen/releases/download/v{version}/Lumen-v{version}-windows-x64.msi',
	],
});
