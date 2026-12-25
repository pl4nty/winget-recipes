export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stescobedo92',
		repo: 'apppass',
	},
	urls: [
		'https://github.com/stescobedo92/apppass/releases/download/{github.rawTag}/apppass-x86_64-pc-windows-msvc.zip',
	],
});
