export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'escanorlabs-source',
		repo: 'escanor-releases',
		method: 'api-sort',
		tagRegex: /^desktop-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/escanorlabs-source/escanor-releases/releases/download/{github.rawTag}/Escanor-{version}-win-x64.exe',
	],
});
