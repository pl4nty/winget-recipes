export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dreamlonglll',
		repo: 'mini-term',
	},
	urls: [
		'https://github.com/dreamlonglll/mini-term/releases/download/v{version}/Mini-Term_{version}_x64-setup.exe',
	],
});
