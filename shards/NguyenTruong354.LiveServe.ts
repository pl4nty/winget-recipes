export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NguyenTruong354',
		repo: 'live-serve',
	},
	urls: [
		'https://github.com/NguyenTruong354/live-serve/releases/download/v{version}/live-serve-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/NguyenTruong354/live-serve/releases/download/v{version}/live-serve-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
