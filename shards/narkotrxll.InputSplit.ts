export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'narkotrxll',
		repo: 'InputSplit',
	},
	urls: [
		'https://github.com/narkotrxll/InputSplit/releases/download/v{version}/InputSplit.exe',
	],
});
