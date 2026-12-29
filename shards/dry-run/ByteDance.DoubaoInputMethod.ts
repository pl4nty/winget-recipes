export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://shurufa.doubao.com/api/v1/app/download_url?platform=windows',
		regex: /windows\/DoubaoIME_Installer_(\d+(?:\.\d+)+)_release\.exe/i,
	},
	urls: [
		'https://lf-wave.doubaocdn.com/obj/doubao-ime/app/windows/DoubaoIME_Installer_{version}_release.exe',
	],
});
