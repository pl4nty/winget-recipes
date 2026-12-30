export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DanielMauderer',
		repo: 'merle',
	},
	urls: [
		'https://github.com/DanielMauderer/merle/releases/download/v{version}/merle-view-x86_64-pc-windows-msvc.exe',
	],
});
