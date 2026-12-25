export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '4G0NYY',
		repo: 'BAKA',
	},
	urls: [
		'https://github.com/4G0NYY/BAKA/releases/download/v{version}/baka-{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/4G0NYY/BAKA/releases/download/v{version}/baka-{version}-aarch64-pc-windows-msvc.zip',
	],
});
