export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://app.gitpod.io/releases/cli/stable/gitpod-windows-amd64.exe'],
		regex: /ases\/cli\/releases\/(\d+(?:\.\d+)+)/i,
	},
});
