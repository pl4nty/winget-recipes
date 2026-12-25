export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Rykode',
		repo: 'GodotHub',
	},
	urls: [
		'https://github.com/Rykode/GodotHub/releases/download/v{version}/GodotHub-{version}-windows-x64.msi',
	],
});
