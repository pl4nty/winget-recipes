export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'certbot',
		repo: 'certbot',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^certbot-beta-installer-win_amd64_signed\.exe$/i,
		perPage: 100,
	},
});
