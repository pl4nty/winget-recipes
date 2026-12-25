export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Austin-Patrician',
		repo: 'multi-cli-studio',
	},
	urls: [
		'https://github.com/Austin-Patrician/multi-cli-studio/releases/download/v{version}/multi-cli-studio_{version}_x86_64-setup.exe',
	],
});
