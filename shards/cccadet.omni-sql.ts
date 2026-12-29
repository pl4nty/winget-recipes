export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cccadet',
		repo: 'omni-sql',
	},
	urls: [
		'https://github.com/cccadet/omni-sql/releases/download/v{version}/omni-sql_{version}_x64-setup.exe',
	],
});
