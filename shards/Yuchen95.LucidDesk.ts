export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Yuch3nE',
		repo: 'luciddesk',
	},
	urls: [
		'https://github.com/Yuch3nE/luciddesk/releases/download/v{version}/LucidDesk-{version}-windows-x64-setup.exe',
	],
});
