export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'a-sit',
		repo: 'PDF-Over',
		tagRegex: /^pdf-over-/,
	},
	urls: [
		'https://github.com/a-sit/PDF-Over/releases/download/{github.rawTag}/PDF-Over-{version}.msi',
	],
});
