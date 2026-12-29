export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://repo.jellyfin.org/files/server/windows/stable/v12.4/amd64/jellyfin_12.4_windows-x64.exe',
		],
		regex: /v(\d+(?:\.\d+)+)/i,
	},
});
