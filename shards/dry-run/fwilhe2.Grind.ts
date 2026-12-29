export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fwilhe2',
		repo: 'grind',
	},
	urls: [
		'https://github.com/fwilhe2/grind/releases/download/v{version}/grind-win32-{version}-x86_64.exe',
	],
});
