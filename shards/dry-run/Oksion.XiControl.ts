export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Oksion',
		repo: 'XiControl',
	},
	urls: [
		'https://github.com/Oksion/XiControl/releases/download/v{version}/XiControl-v{version}-win-x64.exe',
	],
});
