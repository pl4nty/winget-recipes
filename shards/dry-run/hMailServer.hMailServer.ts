export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(github.rawTag, /^hMailServer-([\d.]+)-b(\d+)$/).groups.join('.'),
	github: {
		owner: 'hmailserver',
		repo: 'hmailserver',
		method: 'api-latest',
		assetRegex: /^hMailServer-[\d.]+-B\d+-x64\.exe$/i,
	},
});
