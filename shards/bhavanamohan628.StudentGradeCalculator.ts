export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bhavanamohan628',
		repo: 'StudentGradeCalculator',
	},
	urls: [
		'https://github.com/bhavanamohan628/StudentGradeCalculator/releases/download/{github.rawTag}/StudentGradeCalculatorSetup.msi',
	],
});
