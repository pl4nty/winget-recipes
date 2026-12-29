export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Paryx-games',
		repo: 'roblox-manager',
	},
	urls: [
		'https://github.com/Paryx-games/roblox-manager/releases/download/v{version}/roblox-manager-v{version}-windows-x64-setup.exe',
	],
});
