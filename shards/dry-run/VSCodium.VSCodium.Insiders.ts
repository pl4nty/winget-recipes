export default defineShard({
	strategy: 'github-release',
	version: ({ version }) => version.replace(/-insider$/, ''),
	github: {
		owner: 'VSCodium',
		repo: 'vscodium-insiders',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^(?=\d+(?:[._]\d+)*-insider$)/,
		assetRegex:
			/^(?:VSCodiumUserSetup-x64-\d+(?:[._]\d+)*-insider\.exe|VSCodiumSetup-x64-\d+(?:[._]\d+)*-insider\.exe|VSCodiumUserSetup-arm64-\d+(?:[._]\d+)*-insider\.exe|VSCodiumSetup-arm64-\d+(?:[._]\d+)*-insider\.exe)$/i,
		perPage: 100,
	},
});
