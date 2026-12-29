export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'deepvibe-eu',
		repo: 'DeepVibe',
	},
	urls: [
		'https://github.com/deepvibe-eu/DeepVibe/releases/download/v{version}/DeepVibe-{version}-win-x64.exe',
	],
});
