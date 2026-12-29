export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KROWIEL',
		repo: 'konvir',
	},
	urls: [
		'https://github.com/KROWIEL/konvir/releases/download/v{version}/Konvir-win-Setup.exe',
	],
});
