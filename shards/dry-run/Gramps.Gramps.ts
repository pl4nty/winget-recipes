export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gramps-project',
		repo: 'gramps',
	},
	urls: [
		'https://github.com/gramps-project/gramps/releases/download/v{version}/GrampsAIO-{version}--1_win64.exe',
	],
});
