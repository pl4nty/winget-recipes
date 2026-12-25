export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'emtypyie',
		repo: 'Emtypyie.cli',
	},
	urls: [
		'https://github.com/emtypyie/Emtypyie.cli/releases/download/v{version}/emtypyie-cli-windows-x64-{version}.zip',
	],
});
