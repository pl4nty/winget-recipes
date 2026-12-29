export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yueTc',
		repo: 'Y-Mail',
	},
	urls: [
		'https://github.com/yueTc/Y-Mail/releases/download/v{version}/Y-Mail_{version}_x64_en-US.msi',
	],
});
