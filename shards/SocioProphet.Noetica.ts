export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SocioProphet',
		repo: 'Noetica',
		method: 'api-latest',
		assetRegex: /^Noetica_[\d.]+_x64-setup\.exe$/,
	},
});
