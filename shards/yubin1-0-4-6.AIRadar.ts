export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yubin1-0-4-6',
		repo: 'AI-Radar',
	},
	urls: [
		'https://github.com/yubin1-0-4-6/AI-Radar/releases/download/v{version}/AI.Radar_{version}_x64-setup.exe',
	],
});
