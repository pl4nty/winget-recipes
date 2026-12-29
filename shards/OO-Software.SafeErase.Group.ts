function safeErase(name: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.oo-software.com/en/download',
			regex: new RegExp(
				String.raw`\/download\/current\/${name}"[^>]*>[^<]*<\/a><\/span><span class="downloads__build"[^>]*>Version (\d+(?:\.\d+)+)<`,
				'i',
			),
		},
		urls: [
			`https://package.oo-software.com/winget/safeerase/{version}/oosafeerase_{version}_${file}_eng_x64.msi`,
			`https://package.oo-software.com/winget/safeerase/{version}/oosafeerase_{version}_${file}_deu_x64.msi`,
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://www.oo-software.com/en/safeerase-hard-drive-data-secure-deletion/changelog',
		},
	});
}

export default {
	'OO-Software.SafeErase.Professional': safeErase('oosafeerasepro', 'pro'),
	'OO-Software.SafeErase.Server': safeErase('oosafeerasesrv', 'server'),
};
