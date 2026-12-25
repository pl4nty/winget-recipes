export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hxseven',
		repo: 'Remove-Empty-Directories',
		method: 'api-list',
		kind: 'all',
		tagRegex: /-beta\.\d+$/,
		assetRegex:
			/^(?:red\-v\d+\.\d+\-beta\.\d+\-portable\-win32\.zip|red\-v\d+\.\d+\-beta\.\d+\-portable\-win64\.zip|red\-v\d+\.\d+\-beta\.\d+\-setup\.exe)$/i,
	},
});
