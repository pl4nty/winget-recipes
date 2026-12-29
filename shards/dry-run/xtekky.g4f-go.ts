export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xtekky',
		repo: 'gpt4free',
	},
	urls: [
		'https://github.com/xtekky/gpt4free/releases/download/v{version}/g4f-go-v{version}-windows-amd64.zip',
	],
});
