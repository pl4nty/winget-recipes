export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://voodooshield.com/DefenderUI.aspx',
		regex: /<h\d+>Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://voodooshield.com/downloads/InstallDefenderUI.exe'],
});
