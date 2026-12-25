export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rizinorg',
		repo: 'rizin',
	},
	urls: [
		'https://github.com/rizinorg/rizin/releases/download/v{version}/rizin_installer-v{version}-x86.exe',
		'https://github.com/rizinorg/rizin/releases/download/v{version}/rizin_installer-v{version}-x86_64.exe',
	],
});
