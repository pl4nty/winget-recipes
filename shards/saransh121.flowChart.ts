export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'saransh121',
		repo: 'flowChart',
	},
	urls: [
		'https://github.com/saransh121/flowChart/releases/download/v{version}/flowChart-{version}-win-x64.exe',
	],
});
