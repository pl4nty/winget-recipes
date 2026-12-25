export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mateo-ki',
		repo: 'vcc',
	},
	urls: ['https://github.com/mateo-ki/vcc/releases/download/v{version}/VCC-{version}-win64.exe'],
});
