export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SabakiHQ',
		repo: 'Sabaki',
	},
	urls: [
		'https://github.com/SabakiHQ/Sabaki/releases/download/v{version}/sabaki-v{version}-win-x64-setup.exe',
		'https://github.com/SabakiHQ/Sabaki/releases/download/v{version}/sabaki-v{version}-win-x64-portable.exe',
	],
});
