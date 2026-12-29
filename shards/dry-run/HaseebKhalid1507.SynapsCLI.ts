export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HaseebKhalid1507',
		repo: 'SynapsCLI',
	},
	urls: [
		'https://github.com/HaseebKhalid1507/SynapsCLI/releases/download/v{version}/synaps-x86_64-pc-windows-msvc.zip',
	],
});
