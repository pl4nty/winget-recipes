export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wxhcore',
		repo: 'bumblehive',
		tagRegex: /^desktop-v/,
	},
	urls: [
		'https://github.com/wxhcore/bumblehive/releases/download/{github.rawTag}/BumbleHive_{version}_x64-setup.exe',
	],
});
