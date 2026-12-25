export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ghost-him',
		repo: 'ZeroLaunch-rs',
	},
	urls: [
		'https://github.com/ghost-him/ZeroLaunch-rs/releases/download/v{version}/zerolaunch-rs_{version}_x64_en-US.msi',
		'https://github.com/ghost-him/ZeroLaunch-rs/releases/download/v{version}/zerolaunch-rs_{version}_arm64_en-US.msi',
	],
});
