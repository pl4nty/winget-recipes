export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jiashuoyan0-maker',
		repo: 'ArHub',
	},
	urls: [
		'https://github.com/jiashuoyan0-maker/ArHub/releases/download/v{version}/ArHub-Setup-{version}-lite-x64.exe',
	],
});
