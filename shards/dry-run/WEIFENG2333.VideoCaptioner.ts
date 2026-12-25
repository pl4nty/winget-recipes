export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WEIFENG2333',
		repo: 'VideoCaptioner',
		method: 'api-sort',
		assetRegex: /-Setup-win64-v[\d.]+\.exe$/i,
	},
});
