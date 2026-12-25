export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cryptomator',
		repo: 'cryptomator',
	},
	urls: [
		'https://github.com/cryptomator/cryptomator/releases/download/{version}/Cryptomator-{version}-x64.msi',
	],
});
