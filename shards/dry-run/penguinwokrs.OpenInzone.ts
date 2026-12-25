export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'penguinwokrs',
		repo: 'openinzone',
	},
	urls: [
		'https://github.com/penguinwokrs/openinzone/releases/download/v{version}/OpenInzone-{version}-setup.exe',
	],
});
