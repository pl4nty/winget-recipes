export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kiwiman0706-beep',
		repo: 'deskhatch',
	},
	urls: [
		'https://github.com/kiwiman0706-beep/deskhatch/releases/download/v{version}/DeskHatch-Setup-{version}-x64.exe',
	],
});
