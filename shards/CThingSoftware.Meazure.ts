export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cthing',
		repo: 'meazure',
	},
	urls: [
		'https://github.com/cthing/meazure/releases/download/{github.rawTag}/meazr{version|.|}x64.exe',
	],
});
