export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://languagetool.org/download/windows-desktop/Languagetool.Packaging.appinstaller',
		regex: /Languagetool\.Packaging_(\d+(?:\.\d+)+)_x64\.msixbundle/i,
	},
	urls: [
		'https://languagetool.org/download/windows-desktop/Languagetool.Packaging_{version}/Languagetool.Packaging_{version}_x64.msixbundle',
	],
});
