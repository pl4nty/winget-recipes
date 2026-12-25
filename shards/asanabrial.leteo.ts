export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'asanabrial',
		repo: 'leteo',
	},
	urls: [
		'https://github.com/asanabrial/leteo/releases/download/{github.rawTag}/leteo-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
