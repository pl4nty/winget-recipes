export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://desktopassets.prezi.com/cast/win/releases/Prezi.Video.Web-Installer-x64-4.37.0.0.exe',
		],
		regex: /Prezi\.Video\.Web-Installer-x64-(\d+(?:\.\d+)+)/i,
	},
});
