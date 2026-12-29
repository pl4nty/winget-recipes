export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EvotecIT',
		repo: 'OfficeIMO',
		method: 'api-sort',
		tagRegex: /^Studio-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/EvotecIT/OfficeIMO/releases/download/{github.rawTag}/OfficeIMO-Studio-{version}-win-x64.msi',
		'https://github.com/EvotecIT/OfficeIMO/releases/download/{github.rawTag}/OfficeIMO-Studio-{version}-win-arm64.msi',
	],
});
