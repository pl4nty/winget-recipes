export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'emullernl',
		repo: 'abundio',
	},
	urls: [
		'https://github.com/emullernl/abundio/releases/download/v{version}/Abundio_{version}_x64-setup.exe',
		'https://github.com/emullernl/abundio/releases/download/v{version}/Abundio_{version}_x64_en-US.msi',
	],
});
