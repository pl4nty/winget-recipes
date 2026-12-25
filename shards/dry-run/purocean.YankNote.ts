export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'purocean',
		repo: 'yn',
	},
	urls: [
		'https://github.com/purocean/yn/releases/download/v{version}/Yank-Note-win-x64-{version}.exe',
	],
});
