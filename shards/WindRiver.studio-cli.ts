export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://distro.windriver.com/dist/wrstudio/wrstudio-cli-distro-cd-staged/',
		regex: /href="(\d+\.\d+\.\d+)\/"/i,
	},
	urls: [
		'https://distro.windriver.com/dist/wrstudio/wrstudio-cli-distro-cd-staged/{version}/win64/studio-cli_all.zip',
	],
});
