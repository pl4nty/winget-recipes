export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cojudge',
		repo: 'cojudge',
	},
	urls: [
		'https://github.com/cojudge/cojudge/releases/download/v{version}/Cojudge_{version}_x64-setup.exe',
	],
});
