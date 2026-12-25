export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jurienhamaker',
		repo: 'commitlint',
	},
	urls: [
		'https://github.com/jurienhamaker/commitlint/releases/download/v{version}/commitlint_installer.msi',
	],
});
