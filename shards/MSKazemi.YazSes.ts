export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MSKazemi',
		repo: 'yazses',
	},
	urls: [
		'https://github.com/MSKazemi/yazses/releases/download/v{version}/YazSes-{version}-windows-x64.exe',
	],
});
