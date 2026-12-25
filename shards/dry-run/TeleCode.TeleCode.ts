export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SharakTheDreamstalker',
		repo: 'telecode',
	},
	urls: [
		'https://github.com/SharakTheDreamstalker/telecode/releases/download/v{version}/TeleCode-Setup.exe',
	],
});
