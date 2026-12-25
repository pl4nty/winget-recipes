export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yashau',
		repo: 'prick',
	},
	urls: [
		'https://github.com/yashau/prick/releases/download/v{version}/prk-{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/yashau/prick/releases/download/v{version}/prk-{version}-aarch64-pc-windows-msvc.zip',
	],
});
