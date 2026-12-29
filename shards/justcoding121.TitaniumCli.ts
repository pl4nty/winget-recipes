export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'justcoding121',
		repo: 'titanium-web-proxy',
	},
	urls: [
		'https://github.com/justcoding121/titanium-web-proxy/releases/download/v{version}/Titanium.Cli-win-x64.zip',
	],
});
