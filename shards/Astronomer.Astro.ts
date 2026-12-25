export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'astronomer',
		repo: 'astro-cli',
	},
	urls: [
		'https://github.com/astronomer/astro-cli/releases/download/{github.rawTag}/astro_{version}_windows_amd64.exe',
		'https://github.com/astronomer/astro-cli/releases/download/{github.rawTag}/astro_{version}_windows_arm64.exe',
	],
});
