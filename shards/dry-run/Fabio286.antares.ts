export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'antares-sql',
		repo: 'antares',
	},
	urls: [
		'https://github.com/antares-sql/antares/releases/download/v{version}/Antares-{version}-win_x64.exe',
	],
});
