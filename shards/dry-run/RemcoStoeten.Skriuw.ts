export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'remcostoeten',
		repo: 'skriuw',
		method: 'api-sort',
		tagRegex: /^v?2-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/remcostoeten/skriuw/releases/download/{github.rawTag}/Skriuw_{version}_x64_en-US.msi',
	],
});
