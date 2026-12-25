export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'morning-start',
		repo: 'silk',
	},
	urls: [
		'https://github.com/morning-start/silk/releases/download/v{version}/silk_{version}_x64_en-US.msi',
	],
});
