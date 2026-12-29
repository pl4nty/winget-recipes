export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://ftp.gnu.org/gnu/octave/windows/?C=N;O=D;V=1;F=0;P=*-w64-installer.exe',
		regex: /octave-(\d+(?:\.\d+)+)-w64-installer\.exe/i,
	},
	urls: ['https://ftpmirror.gnu.org/octave/windows/octave-{version}-w64-installer.exe'],
});
