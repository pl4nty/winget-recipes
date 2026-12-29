export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'syedtaj7',
		repo: 'DeskVert',
	},
	urls: [
		'https://github.com/syedtaj7/DeskVert/releases/download/v{version}/Deskvert-Setup-{version}.exe',
	],
});
