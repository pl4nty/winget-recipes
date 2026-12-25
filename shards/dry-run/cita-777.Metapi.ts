export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cita-777',
		repo: 'metapi',
	},
	urls: [
		'https://github.com/cita-777/metapi/releases/download/v{version}/metapi-{version}-win-x64.exe',
	],
});
