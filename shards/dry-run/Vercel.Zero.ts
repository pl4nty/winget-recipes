export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vercel-labs',
		repo: 'zerolang',
	},
	urls: [
		'https://github.com/vercel-labs/zerolang/releases/download/v{version}/zero-win32-x64.exe',
		'https://github.com/vercel-labs/zerolang/releases/download/v{version}/zero-win32-arm64.exe',
	],
});
