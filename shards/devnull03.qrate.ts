export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'devnull03',
		repo: 'qrate',
	},
	urls: [
		'https://github.com/devnull03/qrate/releases/download/v{version}/qrate-{version}-base-x86_64.msi',
	],
});
