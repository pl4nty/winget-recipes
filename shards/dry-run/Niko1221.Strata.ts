export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Niko1221',
		repo: 'Strata',
	},
	urls: [
		'https://github.com/Niko1221/Strata/releases/download/v{version}/Strata-{version}-windows-x64-setup.exe',
	],
});
