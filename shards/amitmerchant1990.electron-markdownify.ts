export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'amitmerchant1990',
		repo: 'electron-markdownify',
		method: 'api-sort',
		assetRegex: /^(?:Markdownify\-win32\-x64\.zip|Markdownify\-win32\-ia32\.zip)$/i,
	},
});
