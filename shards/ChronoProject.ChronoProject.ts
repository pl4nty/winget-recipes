export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'machado-jean',
		repo: 'chrono-project',
	},
	urls: [
		'https://github.com/machado-jean/chrono-project/releases/download/v{version}/Chrono-Project-Windows-x64-Setup.exe',
	],
});
