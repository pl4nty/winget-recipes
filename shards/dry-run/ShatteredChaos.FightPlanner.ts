export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FIREXDF',
		repo: 'SSBUFightPlanner',
	},
	urls: [
		'https://github.com/FIREXDF/SSBUFightPlanner/releases/download/v{version}/FightPlanner-{version}.exe',
	],
});
