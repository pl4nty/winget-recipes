export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'niklas2233',
		repo: 'car-budget-tracker',
	},
	urls: [
		'https://github.com/niklas2233/car-budget-tracker/releases/download/v{version}/CarBudget.Setup.{version}.exe',
	],
});
