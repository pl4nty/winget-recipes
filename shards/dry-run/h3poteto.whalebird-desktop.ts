export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'h3poteto',
		repo: 'whalebird-desktop',
	},
	urls: [
		'https://github.com/h3poteto/whalebird-desktop/releases/download/v{version}/Whalebird-{version}-win-x64.exe',
	],
});
