export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'beulea',
		repo: 'eve-industry-releases',
	},
	urls: [
		'https://github.com/beulea/eve-industry-releases/releases/download/v{version}/Beulea.s.Eve.Industry_{version}_x64-setup.exe',
	],
});
