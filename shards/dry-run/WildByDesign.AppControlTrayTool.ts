export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WildByDesign',
		repo: 'WDACTrayTool',
	},
	urls: [
		'https://github.com/WildByDesign/WDACTrayTool/releases/download/{version}/AppControlTray-{version}.zip',
	],
});
