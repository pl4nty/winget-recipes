export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Milkshiift',
		repo: 'GoofCord',
	},
	urls: [
		'https://github.com/Milkshiift/GoofCord/releases/download/v{version}/GoofCord-Setup-x64.exe',
		'https://github.com/Milkshiift/GoofCord/releases/download/v{version}/GoofCord-Setup-arm64.exe',
	],
});
