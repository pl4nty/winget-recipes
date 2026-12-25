export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'llxisdsh',
		repo: 'const-api-public',
		tagRegex: /^client-v/,
	},
	urls: [
		'https://github.com/llxisdsh/const-api-public/releases/download/{github.rawTag}/const-api_{version}_windows-x86_64-setup.exe',
	],
});
