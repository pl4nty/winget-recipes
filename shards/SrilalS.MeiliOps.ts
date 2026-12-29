export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SrilalS',
		repo: 'MeiliOps',
	},
	urls: [
		'https://github.com/SrilalS/MeiliOps/releases/download/v{version}/MeiliOps_{version}_x64-setup.exe',
	],
});
