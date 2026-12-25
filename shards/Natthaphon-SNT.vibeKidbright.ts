export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Natthaphon-SNT',
		repo: 'vibeKidbright',
	},
	urls: [
		'https://github.com/Natthaphon-SNT/vibeKidbright/releases/download/v{version}/VibeKidbright.IDE_{version}_x64-setup.exe',
	],
});
