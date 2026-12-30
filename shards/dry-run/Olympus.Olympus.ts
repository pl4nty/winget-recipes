export default defineShard({
	strategy: 'github-release',
	// Tags are dates like v21.01.11.07; winget-pkgs has them without the zeros.
	version: ({ github }) => github.rawTag.slice(1).split('.').map(Number).join('.'),
	github: {
		owner: 'EverestAPI',
		repo: 'Olympus',
		method: 'api-latest',
		assetRegex: /^Olympus\.exe$/i,
	},
});
