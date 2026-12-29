export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		project: 'winscp',
		regex: /\/WinSCP-(\d+(?:\.\d+)+)-Setup\.exe(?:[?#]|$)/i,
	},
	urls: [
		'https://sourceforge.net/projects/winscp/files/WinSCP/{version}/WinSCP-{version}-Setup.exe/download',
		'https://sourceforge.net/projects/winscp/files/WinSCP/{version}/WinSCP-{version}.msi/download',
	],
});
