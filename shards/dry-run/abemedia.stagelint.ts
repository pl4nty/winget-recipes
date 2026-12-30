export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'abemedia',
		repo: 'stagelint',
	},
	urls: [
		'https://github.com/abemedia/stagelint/releases/download/{github.rawTag}/stagelint-{version}-aarch64-pc-windows-gnullvm.zip',
		'https://github.com/abemedia/stagelint/releases/download/{github.rawTag}/stagelint-{version}-x86_64-pc-windows-gnu.zip',
	],
});
