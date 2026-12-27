export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BOINC',
		repo: 'boinc',
		method: 'api-sort',
		tagRegex: /^client_release\/\d+\.\d+\//,
		perPage: 100,
		assetRegex: /^boinc_[\d.]+_windows_(x86_64|arm64)\.exe$/i,
	},
});
