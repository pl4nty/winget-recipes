export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Walt7',
		repo: 'WFastPic',
	},
	urls: [
		'https://github.com/Walt7/WFastPic/releases/download/v{version}/WFastPic-{version}-win-x64-setup.exe',
	],
});
