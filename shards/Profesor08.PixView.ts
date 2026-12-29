export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Profesor08',
		repo: 'pixview',
	},
	urls: [
		'https://github.com/Profesor08/pixview/releases/download/v{version}/PixView.exe',
	],
});
