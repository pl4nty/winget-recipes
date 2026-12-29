export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Omni-Technical-Solutions',
		repo: 'VerbNest-releases',
	},
	urls: [
		'https://github.com/Omni-Technical-Solutions/VerbNest-releases/releases/download/v{version}/VerbNest-{version}+77-windows-x64-setup.exe',
	],
});
