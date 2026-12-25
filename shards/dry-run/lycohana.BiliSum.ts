export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lycohana',
		repo: 'BiliSum',
	},
	urls: [
		'https://github.com/lycohana/BiliSum/releases/download/v{version}/BiliSum-{version}-win-x64-Setup.exe',
	],
});
