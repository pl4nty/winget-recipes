export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Benji377',
		repo: 'tooka',
	},
	urls: [
		'https://github.com/Benji377/tooka/releases/download/v{version}/tooka_{version}_x64_en-US.msi',
	],
});
