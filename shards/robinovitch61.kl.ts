export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'robinovitch61',
		repo: 'kl',
	},
	urls: [
		'https://github.com/robinovitch61/kl/releases/download/v{version}/kl_{version}_Windows_x86_64.zip',
		'https://github.com/robinovitch61/kl/releases/download/v{version}/kl_{version}_Windows_i386.zip',
		'https://github.com/robinovitch61/kl/releases/download/v{version}/kl_{version}_Windows_arm64.zip',
	],
});
