export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gantrol',
		repo: 'aiy-desktop',
		method: 'api-sort',
		assetRegex: /^(?:AIY\-Image\-Tools\-\d+\.\d+\.\d+\-win\-x64\.exe)$/i,
	},
});
