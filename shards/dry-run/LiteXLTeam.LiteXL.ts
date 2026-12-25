export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lite-xl',
		repo: 'lite-xl',
	},
	urls: [
		'https://github.com/lite-xl/lite-xl/releases/download/v{version}/LiteXL-v{version}-x86_64-setup.exe',
	],
});
