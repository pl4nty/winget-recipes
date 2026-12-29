export default defineShard({
	strategy: 'github-release',
	version: '{version}.0',
	github: {
		owner: 'Meauxsoft',
		repo: 'mo-search',
	},
	urls: [
		'https://github.com/Meauxsoft/mo-search/releases/download/v{version}/Install_Mo-Search_{version}.0.exe',
	],
});
