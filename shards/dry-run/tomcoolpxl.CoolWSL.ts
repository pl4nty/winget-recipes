export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tomcoolpxl',
		repo: 'CoolWSL',
	},
	urls: [
		'https://github.com/tomcoolpxl/CoolWSL/releases/download/v{version}/CoolWSL-{version}-win-x64.msi',
	],
});
