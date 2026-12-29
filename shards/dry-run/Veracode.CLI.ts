export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://docs.veracode.com/updates/r/Veracode_CLI_Updates',
		regex: /\s*CLI\s*v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://tools.veracode.com/veracode-cli/veracode-cli_{version}_windows_386.zip',
		'https://tools.veracode.com/veracode-cli/veracode-cli_{version}_windows_x86.zip',
	],
});
