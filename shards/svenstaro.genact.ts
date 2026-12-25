export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'svenstaro',
		repo: 'genact',
	},
	urls: [
		'https://github.com/svenstaro/genact/releases/download/{github.rawTag}/genact-{version}-x86_64-pc-windows-msvc.exe',
	],
});
