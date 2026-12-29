export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'coldhighsun',
		repo: 'PayBeat',
	},
	urls: [
		'https://github.com/coldhighsun/PayBeat/releases/download/v{version}/PayBeat-v{version}-setup-win-x64.exe',
	],
});
