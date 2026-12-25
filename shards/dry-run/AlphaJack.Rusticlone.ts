export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AlphaJack',
		repo: 'rusticlone',
	},
	urls: [
		'https://github.com/AlphaJack/rusticlone/releases/download/v{version}/rusticlone-x86_64-pc-windows-msvc.zip',
	],
});
