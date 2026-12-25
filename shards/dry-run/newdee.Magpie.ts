export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'newdee',
		repo: 'magpie',
	},
	urls: [
		'https://github.com/newdee/magpie/releases/download/v{version}/magpie_{version}_x64-setup.exe',
		'https://github.com/newdee/magpie/releases/download/v{version}/magpie_{version}_x64_en-US.msi',
	],
});
