export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'google-gemini',
		repo: 'gemini-api-cli',
	},
	urls: [
		'https://github.com/google-gemini/gemini-api-cli/releases/download/v{version}/gemini-api_Windows_x86_64.zip',
		'https://github.com/google-gemini/gemini-api-cli/releases/download/v{version}/gemini-api_Windows_arm64.zip',
	],
});
