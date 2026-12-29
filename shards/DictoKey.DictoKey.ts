export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'quang101182',
		repo: 'dictokey-pc-releases',
	},
	urls: [
		'https://github.com/quang101182/dictokey-pc-releases/releases/download/v{version}/DictoKey.PC_{version}_x64-setup.exe',
	],
});
