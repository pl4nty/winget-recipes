export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AzmxAI',
		repo: 'llamay-releases',
	},
	urls: [
		'https://github.com/AzmxAI/llamay-releases/releases/download/v{version}/llamay_{version}_windows_amd64_setup.exe',
		'https://github.com/AzmxAI/llamay-releases/releases/download/v{version}/llamay_{version}_windows_arm64_setup.exe',
	],
});
