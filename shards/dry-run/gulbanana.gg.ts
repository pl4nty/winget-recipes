export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gulbanana',
		repo: 'gg',
	},
	urls: ['https://github.com/gulbanana/gg/releases/download/v{version}/gg_{version}_x64_en-US.msi'],
});
