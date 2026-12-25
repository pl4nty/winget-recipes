export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cLLeB',
		repo: 'gear',
	},
	urls: ['https://github.com/cLLeB/gear/releases/download/v{version}/Gear_{version}_x64_en-US.msi'],
});
