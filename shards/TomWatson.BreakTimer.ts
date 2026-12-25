export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tom-james-watson',
		repo: 'breaktimer-app',
	},
	urls: [
		'https://github.com/tom-james-watson/breaktimer-app/releases/download/v{version}/BreakTimer.exe',
	],
});
