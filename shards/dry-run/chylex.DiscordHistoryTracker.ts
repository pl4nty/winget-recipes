export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chylex',
		repo: 'Discord-History-Tracker',
	},
	urls: [
		'https://github.com/chylex/Discord-History-Tracker/releases/download/v{version}/win-x64.zip',
	],
});
