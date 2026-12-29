export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://www.zotero.org/download/client/update/0/0/WINNT_x86/en-US/release/update.xml?force=1',
		path: 'updates.0.update.0._attributes.displayVersion',
	},
	urls: [
		'https://download.zotero.org/client/release/{version}/Zotero-{version}_win32_setup.exe',
		'https://download.zotero.org/client/release/{version}/Zotero-{version}_x64_setup.exe',
		'https://download.zotero.org/client/release/{version}/Zotero-{version}_arm64_setup.exe',
	],
});
