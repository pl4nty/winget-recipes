export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'PLFJY',
		repo: 'ContextMenuMgr',
		method: 'api-list',
		kind: 'all',
		perPage: 100,
		assetRegex:
			/^(?:ContextMenuMgrPlus-[\d.]+-Beta\+[\da-f]+-arm64-self-contained-Setup\.exe|ContextMenuMgrPlus-[\d.]+-Beta\+[\da-f]+-x64-self-contained-Setup\.exe|ContextMenuMgrPlus-[\d.]+-Beta\+[\da-f]+-x86-self-contained-Setup\.exe)$/i,
	},
});
