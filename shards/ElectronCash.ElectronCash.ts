export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Electron-Cash',
		repo: 'Electron-Cash',
		method: 'api-sort',
		assetRegex:
			/^(?:Electron\-Cash\-\d+\.\d+\.\d+\-portable\.exe|Electron\-Cash\-\d+\.\d+\.\d+\-setup\.exe)$/i,
	},
});
