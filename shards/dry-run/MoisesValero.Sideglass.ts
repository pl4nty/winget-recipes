export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'moisesvalero',
		repo: 'sideglass-dashboard',
	},
	urls: [
		'https://github.com/moisesvalero/sideglass-dashboard/releases/download/v{version}/Sideglass_x64-setup.exe',
	],
});
