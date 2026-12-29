export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'avestura',
		repo: 'JalaliTray',
	},
	urls: [
		'https://github.com/avestura/JalaliTray/releases/download/v{version}/JalaliTray-win-x64-self-contained.exe',
	],
});
