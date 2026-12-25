export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ahsuu27488',
		repo: 'taskvane',
	},
	urls: [
		'https://github.com/Ahsuu27488/taskvane/releases/download/{github.rawTag}/Taskvane-{version}-Setup.exe',
	],
});
