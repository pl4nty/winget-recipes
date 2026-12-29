export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'InlitX',
		repo: 'streak',
	},
	urls: [
		'https://github.com/InlitX/streak/releases/download/v{version}/Streak-windows-x64-setup.exe',
	],
});
