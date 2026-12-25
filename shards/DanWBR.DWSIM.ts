export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DanWBR',
		repo: 'dwsim',
		method: 'api-sort',
		assetRegex: /^(?:DWSIM_v\d+_win64_setup\.exe)$/i,
	},
});
