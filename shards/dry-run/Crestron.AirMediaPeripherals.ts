export default defineShard({
	strategy: 'page-match',
	version: '{version|-|.}',
	pageMatch: {
		url: 'https://www.crestron.com/Products/Featured-Solutions/AirMedia/Airmedia-Apps',
		regex: /AirMedia-Peripheral-Installer\/(\d+(?:-\d+)+)/i,
	},
	urls: [
		'https://www.crestron.com/software_files_public/am-100/airmediaperipherals64_{version|-|.}.msi',
	],
});
