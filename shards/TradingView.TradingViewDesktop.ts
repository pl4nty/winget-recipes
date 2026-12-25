export default defineShard({
	strategy: 'appinstaller',
	appinstaller: {
		url: 'https://tvd-packages.tradingview.com/stable/latest/win32/TradingView.appinstaller',
	},
	releaseNotes: {
		releaseNotesUrl:
			'https://www.tradingview.com/support/solutions/43000673888-tradingview-desktop-releases-and-release-notes/',
	},
});
