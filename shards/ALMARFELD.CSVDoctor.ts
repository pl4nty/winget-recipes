export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AlinTibi',
		repo: 'CSVDoctor',
	},
	urls: [
		'https://github.com/AlinTibi/CSVDoctor/releases/download/v{version}/CSVDoctor-v{version}-win-x64.zip',
	],
});
