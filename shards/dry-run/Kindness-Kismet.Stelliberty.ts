export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Kindness-Kismet',
		repo: 'stelliberty',
	},
	urls: [
		'https://github.com/Kindness-Kismet/stelliberty/releases/download/v{version}/stelliberty-v{version}-win-x64-setup.exe',
	],
});
