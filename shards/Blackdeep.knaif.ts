export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'blackdeep-tech',
		repo: 'knaif',
	},
	urls: [
		'https://github.com/blackdeep-tech/knaif/releases/download/v{version}/knaif-{version}-windows-x64-setup.exe',
	],
});
