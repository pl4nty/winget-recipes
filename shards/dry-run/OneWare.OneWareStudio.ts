export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'one-ware',
		repo: 'OneWare',
	},
	urls: [
		'https://github.com/one-ware/OneWare/releases/download/{version}/OneWareStudio-{version}-win-x64.msi',
		'https://github.com/one-ware/OneWare/releases/download/{version}/OneWareStudio-{version}-win-arm64.msi',
	],
});
