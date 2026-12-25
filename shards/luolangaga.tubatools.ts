export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'luolangaga',
		repo: 'tubatools',
	},
	urls: [
		'https://github.com/luolangaga/tubatools/releases/download/v{version}/TubaWinUi3_Setup_{version}_x64.exe',
		'https://github.com/luolangaga/tubatools/releases/download/v{version}/TubaWinUi3_Setup_{version}_arm64.exe',
	],
});
