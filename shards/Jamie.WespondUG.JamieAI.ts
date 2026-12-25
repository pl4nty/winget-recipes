export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'meetjamie',
		repo: 'releases',
		method: 'api-sort',
		tagRegex: /^app-v/,
	},
	urls: [
		'https://github.com/meetjamie/releases/releases/download/{github.rawTag}/Jamie_{version}_x64_en-US.msi',
	],
});
