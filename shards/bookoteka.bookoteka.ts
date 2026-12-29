export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bookoteka',
		repo: 'bookoteka',
	},
	urls: [
		'https://github.com/bookoteka/bookoteka/releases/download/v{version}/bookoteka_{version}_x64_en-US.msi',
	],
});
