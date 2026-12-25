export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AIDotNet',
		repo: 'NextCoWork',
	},
	urls: [
		'https://github.com/AIDotNet/NextCoWork/releases/download/v{version}/NextCoWork-{version}-win-x64-Setup.exe',
	],
});
