export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zeroclaw-labs',
		repo: 'zeroclaw',
	},
	urls: [
		'https://github.com/zeroclaw-labs/zeroclaw/releases/download/v{version}/zeroclaw-x86_64-pc-windows-msvc.zip',
	],
});
