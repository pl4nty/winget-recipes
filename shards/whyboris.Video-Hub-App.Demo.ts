export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'whyboris',
		repo: 'Video-Hub-App',
		method: 'api-latest',
		assetRegex: /^Video\.Hub\.App\.3\.Demo\.Setup\.[\d.]+\.exe$/i,
	},
	version: '{version}-demo',
});
