export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Rykode',
		repo: 'Golem',
	},
	urls: [
		'https://github.com/Rykode/Golem/releases/download/v{version}/GodotHub-{version}-windows-x64.msi',
	],
});
