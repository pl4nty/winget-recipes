export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'binbat',
		repo: 'live777',
	},
	urls: [
		'https://github.com/binbat/live777/releases/download/v{version}/whipinto-v{version}-i686-pc-windows-msvc.exe',
		'https://github.com/binbat/live777/releases/download/v{version}/whipinto-v{version}-x86_64-pc-windows-msvc.exe',
		'https://github.com/binbat/live777/releases/download/v{version}/whipinto-v{version}-aarch64-pc-windows-msvc.exe',
	],
});
