export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xlollx',
		repo: 'Trackhop',
		method: 'api-sort',
		tagRegex: /^server-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/xlollx/Trackhop/releases/download/{github.rawTag}/Trackhop-Desktop-v{version}-windows.msi',
	],
});
