export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'silvatower',
		repo: 'towermasterstudio',
	},
	urls: [
		'https://github.com/silvatower/towermasterstudio/releases/download/v{version}/TowerMaster-win-x64.zip',
	],
});
